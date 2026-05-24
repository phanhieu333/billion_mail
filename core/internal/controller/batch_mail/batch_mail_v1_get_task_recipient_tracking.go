package batch_mail

import (
	v1 "billionmail-core/api/batch_mail/v1"
	"billionmail-core/internal/service/public"
	"context"

	"github.com/gogf/gf/v2/errors/gerror"
	"github.com/gogf/gf/v2/frame/g"
)

func (c *ControllerV1) GetTaskRecipientTracking(ctx context.Context, req *v1.GetTaskRecipientTrackingReq) (res *v1.GetTaskRecipientTrackingRes, err error) {
	res = &v1.GetTaskRecipientTrackingRes{}

	if req.Page <= 0 {
		req.Page = 1
	}
	if req.PageSize <= 0 {
		req.PageSize = 20
	}

	baseQuery := g.DB().Model("recipient_info ri").
		Where("ri.task_id", req.TaskId).
		Where("ri.is_sent", 1).
		Where("ri.message_id != ''")

	if req.Recipient != "" {
		baseQuery = baseQuery.WhereLike("ri.recipient", "%"+req.Recipient+"%")
	}
	//
	switch req.Status {
	case "opened":
		baseQuery = baseQuery.Where("EXISTS (SELECT 1 FROM mailstat_opened mo WHERE mo.message_id = ri.message_id)")
	case "clicked":
		baseQuery = baseQuery.Where("EXISTS (SELECT 1 FROM mailstat_clicked mc WHERE mc.message_id = ri.message_id)")
	case "unopened":
		baseQuery = baseQuery.Where("NOT EXISTS (SELECT 1 FROM mailstat_opened mo WHERE mo.message_id = ri.message_id)")
	case "unsubscribed":
		baseQuery = baseQuery.Where("EXISTS (SELECT 1 FROM unsubscribe_records ur WHERE ur.email = ri.recipient AND ur.task_id = ri.task_id)")
	}

	count, err := baseQuery.Count()
	if err != nil {
		res.Code = 500
		res.SetError(gerror.New(public.LangCtx(ctx, "Failed to count recipients")))
		return
	}

	type recipientRow struct {
		Recipient string `json:"recipient"`
		MessageId string `json:"message_id"`
		SentTime  int64  `json:"sent_time"`
	}

	var rows []recipientRow
	err = baseQuery.
		Fields("ri.recipient", "ri.message_id", "ri.sent_time").
		OrderDesc("ri.sent_time").
		Limit((req.Page-1)*req.PageSize, req.PageSize).
		Scan(&rows)
	if err != nil {
		res.Code = 500
		res.SetError(gerror.New(public.LangCtx(ctx, "Failed to query recipients")))
		return
	}

	list := make([]*v1.RecipientTrackingItem, 0, len(rows))

	for _, row := range rows {
		item := &v1.RecipientTrackingItem{
			Recipient: row.Recipient,
			MessageId: row.MessageId,
			SentTime:  row.SentTime,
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

		unsubResult, _ := g.DB().Model("unsubscribe_records").
			Where("email", row.Recipient).
			Where("task_id", req.TaskId).
			Fields("unsubscribe_time").
			One()
		if unsubResult != nil && !unsubResult.IsEmpty() {
			item.IsUnsubscribed = true
			item.UnsubscribeTime = unsubResult["unsubscribe_time"].Int64()
		}

		list = append(list, item)
	}

	res.Data.Total = count
	res.Data.List = list
	res.SetSuccess(public.LangCtx(ctx, "Success"))
	return
}
