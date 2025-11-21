require "active_support/core_ext/integer/time"

Rails.application.configure do
  config.cache_classes = false
  config.eager_load = false
  config.consider_all_requests_local = true
  config.hosts.clear
  config.action_controller.perform_caching = false
  config.active_storage.service = :local
  config.active_job.queue_adapter = :async
  config.assets.debug = true
  config.assets.quiet = true
end
