class Metric < ApplicationRecord
  belongs_to :category

  validates :name, presence: true
  validates :description, presence: true
  validates :current_value, presence: true
  validates :previous_value, presence: true

  def trend
    if current_value > previous_value
      'up'
    elsif current_value < previous_value
      'down'
    else
      'neutral'
    end
  end

  def category_name
    category&.name
  end
end
