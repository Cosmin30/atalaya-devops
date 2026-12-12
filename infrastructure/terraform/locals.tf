locals {
  resource_group_name = "${var.project_name}-${var.environment}-rg"

  common_tags = merge(
    {
      project     = var.project_name
      environment = var.environment
      owner       = var.owner
      managed_by  = "terraform"
    },
    var.extra_tags
  )
}
