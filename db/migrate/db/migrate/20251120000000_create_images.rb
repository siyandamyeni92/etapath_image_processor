class CreateImages < ActiveRecord::Migration[7.1]
  def change
    create_table :images do |t|
      t.string :name, null: false
      t.integer :status, default: 0, null: false
      t.timestamps
    end
  end
end
