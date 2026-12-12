variable "project_name" {
  description = "Project identifier"
  type        = string
  default     = "atalaya"
}

variable "environment" {
  description = "Deployment environment"

  type    = string
  default = "dev"

  validation {
    condition = contains(
      ["dev", "staging", "prod"],
      var.environment
    )

    error_message = "Environment must be dev, staging or prod."
  }
}

variable "location" {
  description = "Azure deployment region"
  type        = string
  default     = "Spain Central"
}

variable "owner" {
  description = "Infrastructure owner"
  type        = string
  default     = "CD Atalaya DevOps"
}

variable "extra_tags" {
  description = "Additional resource tags"
  type        = map(string)
  default     = {}
}
