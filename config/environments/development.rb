# config/environments/development.rb

require 'active_support/logger'

# Ensure Rails.logger is never nil (fixes Puma errors on Windows)
Rails.logger ||= ActiveSupport::Logger.new(File.join(__dir__, "../../log/development.log"))

Rails.application.configure do
  config.logger = ActiveSupport::TaggedLogging.new(Rails.logger)
  config.log_level = :debug

  # Other config below
  config.cache_classes = false
  config.eager_load = false
  config.public_file_server.enabled = true
  config.hosts.clear
  config.hosts << "localhost"
  config.hosts << "127.0.0.1"
  config.consider_all_requests_local = true
  config.active_storage.service = :local
  config.active_job.queue_adapter = :async
end
