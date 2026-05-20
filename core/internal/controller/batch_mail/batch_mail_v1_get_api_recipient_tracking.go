package batch_mail

import (
	v1 "billionmail-core/api/batch_mail/v1"
	"billionmail-core/internal/service/public"
	"context"

	"github.com/gogf/gf/v2/errors/gerror"
	"github.com/gogf/gf/v2/frame/g"
)

func (c *ControllerV1) GetApiRecipientTracking(ctx context.Context, req *v1.GetApiRecipientTrackingReq) (res *v1.GetApiRecipientTrackingRes, err error) {
	res = &v1.GetApiRecipientTrackingRes{}

	if req.Page <= 0 {
		req.Page = 1
	}
	if req.PageSize <= 0 {
		req.PageSize = 20
	}

	baseQuery := g.DB().Model("api_mail_logs aml").
		Where("aml.api_id", req.ApiId).
		Where("aml.status", 2).
		Where("aml.message_id != ''")

	if req.Recipient != "" {
		baseQuery = baseQuery.WhereLike("aml.recipient", "%"+req.Recipient+"%")
	}

	switch req.Status {
	case "opened":
		baseQuery = baseQuery.Where("EXISTS (SELECT 1 FROM mailstat_opened mo WHERE mo.message_id = aml.message_id)")
	case "clicked":
		baseQuery = baseQuery.Where("EXISTS (SELECT 1 FROM mailstat_clicked mc WHERE mc.message_id = aml.message_id)")
	case "unopened":
		baseQuery = baseQuery.Where("NOT EXISTS (SELECT 1 FROM mailstat_opened mo WHERE mo.message_id = aml.message_id)")
	}

	count, err := baseQuery.Count()
	if err != nil {
		res.Code = 500
		res.SetError(gerror.New(public.LangCtx(ctx, "Failed to count recipients")))
		return
	}

	type apiMailRow struct {
		Recipient string `json:"recipient"`
		MessageId string `json:"message_id"`
		CreateTime int64 `json:"create_time"`
	}

	var rows []apiMailRow
	err = baseQuery.
		Fields("aml.recipient", "aml.message_id", "aml.create_time").
		OrderDesc("aml.create_time").
		Limit((req.Page-1)*req.PageSize, req.PageSize).
		Scan(&rows)
	if err != nil {
		res.Code = 500
		res.SetError(gerror.New(public.LangCtx(ctx, "Failed to query recipients")))
		return
	}

	list := make([]*v1.ApiRecipientTrackingItem, 0, len(rows))

	for _, row := range rows {
		item := &v1.ApiRecipientTrackingItem{
			Recipient: row.Recipient,
			MessageId: row.MessageId,
			SentTime:  row.CreateTime,
		}

		if row.MessageId != "" {
			openResult, _ := g.DB().Model("mailstat_opened").
				Where("message_id", row.MessageId).
				Fields("MIN(log_time_millis) as first_time", "COUNT(*) as cnt").
				One()
			if openResult != nil && openResult["cnt"].Int() > 0 {
				item.IsOpened = true
				item.FirstOpenTime = openResult["first_time"].Int64()
				item.OpenCount = openResult["cnt"].Int()
			}

			clickResult, _ := g.DB().Model("mailstat_clicked").
				Where("message_id", row.MessageId).
				Fields("MIN(log_time_millis) as first_time", "COUNT(*) as cnt").
				One()
			if clickResult != nil && clickResult["cnt"].Int() > 0 {
				item.IsClicked = true
				item.FirstClickTime = clickResult["first_time"].Int64()
				item.ClickCount = clickResult["cnt"].Int()
			}
		}

		list = append(list, item)
	}

	res.Data.Total = count
	res.Data.List = list
	res.SetSuccess(public.LangCtx(ctx, "Success"))
	return
}
