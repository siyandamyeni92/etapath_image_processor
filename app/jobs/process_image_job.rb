class ProcessImageJob < ApplicationJob
  queue_as :default

  def perform(image_id)
    image = Image.find_by(id: image_id)
    return unless image && image.file.attached?

    image.update(status: :processing)
    # Simulate processing: in real app use ImageProcessing/mini_magick
    begin
      # Example: generate variant to ensure file is processed
      image.file.variant(resize_to_limit: [300, 300]).processed
      image.update(status: :completed)
    rescue => e
      image.update(status: :failed)
      raise
    end
  end
end
