# config/environments/test.rb

require "active_support/core_ext/integer/time"
require "active_support/logger"

Rails.application.configure do
  # -------------------------------
  # Logger setup (Windows-friendly)
  # -------------------------------
  logger = ActiveSupport::Logger.new($stdout)
  logger.formatter = config.log_formatter if config.respond_to?(:log_formatter)
  config.logger = ActiveSupport::TaggedLogging.new(logger)
  config.log_level = :info

  # -------------------------------
  # Test environment settings
  # -------------------------------
  config.cache_classes = true
  config.eager_load = false
  config.public_file_server.enabled = true
  config.consider_all_requests_local = true
  config.action_dispatch.show_exceptions = false
  config.action_controller.perform_caching = false

  # -------------------------------
  # ActiveStorage & ActiveJob for tests
  # -------------------------------
  config.active_storage.service = :test
  config.active_job.queue_adapter = :inline
end
