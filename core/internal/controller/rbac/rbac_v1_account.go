package rbac

import (
	v1 "billionmail-core/api/rbac/v1"
	"billionmail-core/internal/model"
	service "billionmail-core/internal/service/rbac"
	"context"
	"fmt"

	"github.com/gogf/gf/v2/errors/gerror"
	"github.com/gogf/gf/v2/frame/g"
	"github.com/gogf/gf/v2/util/gconv"
)

// AccountList returns a paginated list of accounts
func (c *ControllerV1) AccountList(ctx context.Context, req *v1.AccountListReq) (res *v1.AccountListRes, err error) {
	res = &v1.AccountListRes{}

	accounts, total, err := service.Account().GetList(ctx, req.Page, req.PageSize, req.Username, req.Email, req.Status)
	if err != nil {
		res.SetError(gerror.New("Failed to get account list"))
		return
	}

	list := make([]v1.AccountInfoItem, 0, len(accounts))
	for _, acc := range accounts {
		roles, _ := service.Account().GetAccountRoles(ctx, acc.AccountId)
		roleNames := make([]string, 0, len(roles))
		roleIds := make([]int64, 0, len(roles))
		for _, r := range roles {
			roleNames = append(roleNames, r.RoleName)
			roleIds = append(roleIds, r.RoleId)
		}
		list = append(list, v1.AccountInfoItem{
			Id:         acc.AccountId,
			Username:   acc.Username,
			Email:      acc.Email,
			Status:     acc.Status,
			Language:   acc.Language,
			CreateTime: acc.CreateTime,
			Roles:      roleNames,
			RoleIds:    roleIds,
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

// AccountCreate creates a new user account
func (c *ControllerV1) AccountCreate(ctx context.Context, req *v1.AccountCreateReq) (res *v1.AccountCreateRes, err error) {
	res = &v1.AccountCreateRes{}

	exists, err := service.Account().UsernameExists(ctx, req.Username)
	if err != nil {
		res.SetError(gerror.New("Failed to check username"))
		return
	}
	if exists {
		err = fmt.Errorf("username already exists")
		return
	}

	accountId, err := service.Account().Create(ctx, &model.Account{
		Username: req.Username,
		Password: req.Password,
		Email:    req.Email,
		Status:   req.Status,
		Language: req.Lang,
	})
	if err != nil {
		res.SetError(gerror.New("Failed to create account"))
		return
	}

	if len(req.RoleIds) > 0 {
		if bindErr := service.Account().BindRoles(ctx, accountId, req.RoleIds); bindErr != nil {
			g.Log().Error(ctx, "Account created but failed to assign roles:", bindErr)
			res.SetError(gerror.New("Account created but failed to assign roles"))
			return
		}
	} else {
		userRoleId, roleErr := getRoleIdByName(ctx, "user")
		if roleErr == nil && userRoleId > 0 {
			_ = service.Account().AssignRole(ctx, accountId, userRoleId)
		}
	}

	res.Success = true
	res.Code = 0
	res.Msg = "Account created successfully"
	res.Data.AccountId = accountId
	return
}

// AccountUpdate updates an existing user account
func (c *ControllerV1) AccountUpdate(ctx context.Context, req *v1.AccountUpdateReq) (res *v1.AccountUpdateRes, err error) {
	res = &v1.AccountUpdateRes{}

	account, err := service.Account().GetById(ctx, req.AccountId)
	if err != nil || account == nil {
		err = fmt.Errorf("account not found")
		return
	}

	if req.Username != "" && req.Username != account.Username {
		exists, checkErr := service.Account().UsernameExists(ctx, req.Username)
		if checkErr != nil {
			res.SetError(gerror.New("Failed to check username"))
			return
		}
		if exists {
			err = fmt.Errorf("username already exists")
			return
		}
		account.Username = req.Username
	}

	if req.Email != "" {
		account.Email = req.Email
	}
	if req.Status >= 0 {
		account.Status = req.Status
	}
	if req.Lang != "" {
		account.Language = req.Lang
	}

	if err = service.Account().Update(ctx, account); err != nil {
		res.SetError(gerror.New("Failed to update account"))
		return
	}

	if len(req.RoleIds) > 0 {
		if bindErr := service.Account().BindRoles(ctx, req.AccountId, req.RoleIds); bindErr != nil {
			g.Log().Error(ctx, "Account updated but failed to assign roles:", bindErr)
			res.SetError(gerror.New("Account updated but failed to assign roles"))
			return
		}
	}

	res.Success = true
	res.Code = 0
	res.Msg = "Account updated successfully"
	return
}

// AccountPassword updates the password for a user account
func (c *ControllerV1) AccountPassword(ctx context.Context, req *v1.AccountPasswordReq) (res *v1.AccountPasswordRes, err error) {
	res = &v1.AccountPasswordRes{}

	if err = service.Account().UpdatePassword(ctx, req.AccountId, req.NewPassword); err != nil {
		res.SetError(gerror.New("Failed to update password"))
		return
	}

	res.Success = true
	res.Code = 0
	res.Msg = "Password updated successfully"
	return
}

// AccountDelete deletes a user account
func (c *ControllerV1) AccountDelete(ctx context.Context, req *v1.AccountDeleteReq) (res *v1.AccountDeleteRes, err error) {
	res = &v1.AccountDeleteRes{}

	roles, _ := service.Account().GetAccountRoles(ctx, req.AccountId)
	for _, role := range roles {
		if role.RoleName == "admin" {
			err = fmt.Errorf("cannot delete admin account")
			return
		}
	}

	if err = service.Account().Delete(ctx, req.AccountId); err != nil {
		res.SetError(gerror.New("Failed to delete account"))
		return
	}

	res.Success = true
	res.Code = 0
	res.Msg = "Account deleted successfully"
	return
}

// AccountMenus returns frontend menus allowed for the current account
func (c *ControllerV1) AccountMenus(ctx context.Context, req *v1.AccountMenusReq) (res *v1.AccountMenusRes, err error) {
	res = &v1.AccountMenusRes{}

	request := g.RequestFromCtx(ctx)
	accountId := gconv.Int64(request.GetCtxVar("accountId"))
	if accountId == 0 {
		res.SetError(gerror.New("Unauthorized"))
		return
	}

	roles := getCurrentRoleNames(ctx)
	if len(roles) == 0 {
		accountRoles, roleErr := service.Account().GetAccountRoles(ctx, accountId)
		if roleErr != nil {
			res.SetError(gerror.New("Failed to get account roles"))
			return
		}
		for _, role := range accountRoles {
			roles = append(roles, role.RoleName)
		}
	}

	menus, paths, menuErr := service.Permission().GetAllowedMenus(ctx, accountId, roles)
	if menuErr != nil {
		g.Log().Error(ctx, "Failed to get account allowed menus:", menuErr)
		res.SetError(gerror.New("Failed to get allowed menus"))
		return
	}

	res.Success = true
	res.Code = 0
	res.Msg = "OK"
	res.Data.Menus = make([]v1.AccountMenuItem, 0, len(menus))
	for _, item := range menus {
		res.Data.Menus = append(res.Data.Menus, v1.AccountMenuItem{
			Key:      item.Key,
			Path:     item.Path,
			TitleKey: item.TitleKey,
		})
	}
	res.Data.Paths = paths
	return
}

func getRoleIdByName(ctx context.Context, roleName string) (int64, error) {
	roles, err := service.Role().GetAll(ctx)
	if err != nil {
		return 0, err
	}
	for _, r := range roles {
		if r.RoleName == roleName {
			return r.RoleId, nil
		}
	}
	return 0, fmt.Errorf("role %s not found", roleName)
}

func getCurrentRoleNames(ctx context.Context) []string {
	request := g.RequestFromCtx(ctx)
	if request == nil {
		return nil
	}

	rolesVal := request.GetCtxVar("roles").Val()
	switch roles := rolesVal.(type) {
	case []model.Role:
		roleNames := make([]string, 0, len(roles))
		for _, role := range roles {
			roleNames = append(roleNames, role.RoleName)
		}
		return roleNames
	default:
		return gconv.Strings(roles)
	}
}

// func (c *ControllerV1) GetAllPermissions(ctx context.Context, req *v1.PermissionListReq) (res *v1.PermissionListRes, err error) {
// 	res = &v1.PermissionListRes{}

// 	permissions, err := service.Permission().GetAll(ctx)
// 	list := make([]v1.PermissionInfoItem, 0, len(permissions))
// 	for _, perm := range permissions {
// 		list = append(list, v1.PermissionInfoItem{
// 			Id:          perm.PermissionId,
// 			Name:        perm.PermissionName,
// 			Description: perm.Description,
// 			Module:      perm.Module,
// 			Action:      perm.Action,
// 			Resource:    perm.Resource,
// 			Status:      perm.Status,
// 			CreateTime:  perm.CreateTime,
// 			UpdateTime:  perm.UpdateTime,
// 		})
// 	}
// 	if err != nil {
// 		res.SetError(gerror.New("Failed to get all permissions"))
// 		return
// 	}

// 	res.Success = true
// 	res.Code = 200
// 	res.Msg = "OK"
// 	res.Data.List = list
// 	res.Data.Total = len(permissions)
// 	res.Data.Page = req.Page
// 	return

// }
