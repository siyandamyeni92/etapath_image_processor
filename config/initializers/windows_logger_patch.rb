# Windows fix for Rails 7.1+ server 'formatter' issue
if Gem.win_platform?
  Rails.application.config.after_initialize do
    Rails.logger ||= Logger.new($stdout)
  end
end
