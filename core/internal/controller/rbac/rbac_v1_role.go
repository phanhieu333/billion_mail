package rbac

import (
	v1 "billionmail-core/api/rbac/v1"
	service "billionmail-core/internal/service/rbac"
	"context"

	"github.com/gogf/gf/v2/errors/gerror"
)

// RoleList returns a paginated list of roles.
func (c *ControllerV1) RoleList(ctx context.Context, req *v1.RoleListReq) (res *v1.RoleListRes, err error) {
	res = &v1.RoleListRes{}

	roles, total, err := service.Role().GetList(ctx, req.Page, req.PageSize, req.Name, req.Status)
	if err != nil {
		res.SetError(gerror.New("Failed to get role list"))
		return
	}

	list := make([]v1.RoleInfoItem, 0, len(roles))
	for _, role := range roles {
		list = append(list, v1.RoleInfoItem{
			Id:          role.RoleId,
			Name:        role.RoleName,
			Description: role.Description,
			Status:      role.Status,
			CreateTime:  role.CreateTime,
		})
	}

	res.Success = true
	res.Code = 0
	res.Msg = "OK"
	res.Data.List = list
	res.Data.Total = total
	res.Data.Page = req.Page
	return
}
