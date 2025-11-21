ENV['BUNDLE_GEMFILE'] ||= File.expand_path('../Gemfile', __dir__)

require 'bundler/setup' # Set up gems listed in the Gemfile.

# Load bootsnap if available (optional, speeds up boot)
begin
  require 'bootsnap/setup'
rescue LoadError
  warn "Bootsnap not installed, continuing without it."
end
