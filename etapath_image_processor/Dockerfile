FROM ruby:3.2
RUN apt-get update -qq && apt-get install -y nodejs postgresql-client
WORKDIR /app
COPY . /app
RUN bundle install
CMD ["bundle", "exec", "rails", "server", "-b", "0.0.0.0"]
