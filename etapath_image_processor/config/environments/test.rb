require "active_support/core_ext/integer/time"

Rails.application.configure do
  config.cache_classes = true
  config.eager_load = false
  config.consider_all_requests_local = true
  config.hosts.clear
  config.active_storage.service = :test
  config.active_job.queue_adapter = :inline
end
