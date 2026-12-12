output "resource_group_name" {
  description = "Created Azure Resource Group"
  value       = azurerm_resource_group.main.name
}

output "resource_group_location" {
  description = "Azure region"
  value       = azurerm_resource_group.main.location
}

output "resource_group_id" {
  description = "Resource Group resource ID"
  value       = azurerm_resource_group.main.id
}
