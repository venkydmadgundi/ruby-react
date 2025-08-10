# db/migrate/20250705120500_create_metrics.rb
class CreateMetrics < ActiveRecord::Migration[7.1]
  def change
    create_table :metrics do |t|
      t.string :name, null: false
      t.text :description
      t.references :category, null: false, foreign_key: true

      t.float :current_value, null: false, default: 0.0
      t.float :previous_value, null: false, default: 0.0

      t.timestamps
    end

    add_index :metrics, :name
  end
end
