Rails.application.routes.draw do
  root "images#index"
  resources :images
  get "/up", to: "health#up"
end
