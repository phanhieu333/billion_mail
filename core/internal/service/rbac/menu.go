package rbac

import (
	"context"
	"time"

	"github.com/gogf/gf/v2/frame/g"
)

// MenuPermission maps frontend routes to backend permissions.
type MenuPermission struct {
	Key         string `json:"key"`
	Path        string `json:"path"`
	TitleKey    string `json:"titleKey"`
	Module      string `json:"module"`
	Action      string `json:"action"`
	Resource    string `json:"resource"`
	Description string `json:"description"`
}

// AllowedMenu is the menu payload returned to the frontend.
type AllowedMenu struct {
	Key      string `json:"key"`
	Path     string `json:"path"`
	TitleKey string `json:"titleKey"`
}

var menuRegistry = []MenuPermission{
	{Key: "overview", Path: "/overview", TitleKey: "layout.menu.overview", Module: "overview", Action: "read", Resource: "overview", Description: "Overview dashboard"},
	{Key: "market", Path: "/market", TitleKey: "layout.menu.market", Module: "batch_mail", Action: "read", Resource: "batch_mail", Description: "Email marketing"},
	{Key: "template", Path: "/template", TitleKey: "layout.menu.template", Module: "email_template", Action: "read", Resource: "email_template", Description: "Email templates"},
	{Key: "api", Path: "/send", TitleKey: "layout.menu.sendApi", Module: "batch_mail", Action: "api", Resource: "batch_mail", Description: "Send API"},
	{Key: "contacts", Path: "/contacts", TitleKey: "layout.menu.contacts", Module: "contact", Action: "read", Resource: "contact", Description: "Contacts"},
	{Key: "domain", Path: "/domain", TitleKey: "layout.menu.domain", Module: "domains", Action: "read", Resource: "domains", Description: "Mail domains"},
	{Key: "mailbox", Path: "/mailbox", TitleKey: "layout.menu.mailboxes", Module: "mail_boxes", Action: "read", Resource: "mail_boxes", Description: "Mailboxes"},
	{Key: "smtp", Path: "/smtp", TitleKey: "", Module: "relay", Action: "read", Resource: "relay", Description: "SMTP relay"},
	{Key: "settings", Path: "/settings", TitleKey: "layout.menu.settings", Module: "settings", Action: "read", Resource: "settings", Description: "Settings"},
	{Key: "logs", Path: "/logs", TitleKey: "layout.menu.logs", Module: "operation_log", Action: "read", Resource: "operation_log", Description: "Operation logs"},
	{Key: "video-outreach", Path: "/video-outreach", TitleKey: "layout.menu.videoOutreach", Module: "video_outreach", Action: "read", Resource: "video_outreach", Description: "Video outreach"},
	{Key: "users", Path: "/users", TitleKey: "layout.menu.users", Module: "account", Action: "read", Resource: "account", Description: "User management"},
}

// DefaultMenuPermissions returns the canonical menu permission registry.
func DefaultMenuPermissions() []MenuPermission {
	return menuRegistry
}

// EnsureDefaultMenuPermissions seeds permission rows used by the frontend menu.
func EnsureDefaultMenuPermissions(ctx context.Context) error {
	now := time.Now().Unix()
	for _, item := range menuRegistry {
		permissionName := item.Module + ":" + item.Action + ":" + item.Resource
		_, err := g.DB().Model("permission").InsertIgnore(g.Map{
			"permission_name": permissionName,
			"description":     item.Description,
			"module":          item.Module,
			"action":          item.Action,
			"resource":        item.Resource,
			"status":          1,
			"create_time":     now,
			"update_time":     now,
		})
		if err != nil {
			return err
		}
	}
	return nil
}

// BindDefaultUserMenuPermissions grants the default limited menus to the user role.
func BindDefaultUserMenuPermissions(ctx context.Context, userRoleId int64) error {
	defaultKeys := map[string]struct{}{
		"overview": {},
		"market":   {},
		"template": {},
	}

	now := time.Now().Unix()
	for _, item := range menuRegistry {
		if _, ok := defaultKeys[item.Key]; !ok {
			continue
		}

		permissionId, err := g.DB().Model("permission").
			Where("module = ?", item.Module).
			Where("action = ?", item.Action).
			Where("resource = ?", item.Resource).
			Value("permission_id")
		if err != nil {
			return err
		}
		if permissionId == nil {
			continue
		}

		_, err = g.DB().Model("role_permission").InsertIgnore(g.Map{
			"role_id":       userRoleId,
			"permission_id": permissionId.Int64(),
			"create_time":   now,
		})
		if err != nil {
			return err
		}
	}

	return nil
}

// GetAllowedMenus returns frontend menus visible to the current account.
func (s *permissionService) GetAllowedMenus(ctx context.Context, accountId int64, roles []string) ([]AllowedMenu, []string, error) {
	if hasRole(roles, "admin") {
		return allMenus()
	}

	menus := make([]AllowedMenu, 0, len(menuRegistry))
	paths := make([]string, 0, len(menuRegistry))
	for _, item := range menuRegistry {
		ok, err := s.Check(ctx, accountId, item.Module, item.Action, item.Resource)
		if err != nil {
			return nil, nil, err
		}
		if !ok {
			continue
		}

		menus = append(menus, AllowedMenu{
			Key:      item.Key,
			Path:     item.Path,
			TitleKey: item.TitleKey,
		})
		paths = append(paths, item.Path)
	}

	return menus, paths, nil
}

func allMenus() ([]AllowedMenu, []string, error) {
	menus := make([]AllowedMenu, 0, len(menuRegistry))
	paths := make([]string, 0, len(menuRegistry))
	for _, item := range menuRegistry {
		menus = append(menus, AllowedMenu{
			Key:      item.Key,
			Path:     item.Path,
			TitleKey: item.TitleKey,
		})
		paths = append(paths, item.Path)
	}
	return menus, paths, nil
}

func hasRole(roles []string, roleName string) bool {
	for _, role := range roles {
		if role == roleName {
			return true
		}
	}
	return false
}
