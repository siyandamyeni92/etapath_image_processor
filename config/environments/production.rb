require 'active_support/logger'

Rails.application.configure do
  log_file = File.open(Rails.root.join("log", "#{Rails.env}.log"), "a")
  log_file.sync = true

  logger = ActiveSupport::Logger.new(log_file)
  logger.formatter = config.log_formatter if config.respond_to?(:log_formatter)
  config.logger = ActiveSupport::TaggedLogging.new(logger)
  config.log_level = :debug

  # keep the rest of your development config here
end


  # -------------------------------
  # Error reporting & caching
  # -------------------------------
  config.cache_classes = true
  config.eager_load = true
  config.consider_all_requests_local = true

  # -------------------------------
  # Static files
  # -------------------------------
  config.public_file_server.enabled = true

  # -------------------------------
  # Hosts
  # -------------------------------
  config.hosts.clear
  config.hosts << "localhost"
  config.hosts << "127.0.0.1"

  # -------------------------------
  # ActiveStorage & ActiveJob
  # -------------------------------
  config.active_storage.service = :local
  config.active_job.queue_adapter = :async
end
