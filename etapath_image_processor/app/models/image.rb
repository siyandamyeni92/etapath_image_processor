class Image < ApplicationRecord
  has_one_attached :file
  validates :name, presence: true

  enum status: { pending: 0, processing: 1, completed: 2, failed: 3 }
end
