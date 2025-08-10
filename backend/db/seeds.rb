# This file should ensure the existence of records required to run the application in every environment (production,
# development, test). The code here should be idempotent so that it can be executed at any point in every environment.
# The data can then be loaded with the bin/rails db:seed command (or created alongside the database with db:setup).
#
# Example:
#
#   ["Action", "Comedy", "Drama", "Horror"].each do |genre_name|
#     MovieGenre.find_or_create_by!(name: genre_name)
#   end
# db/seeds.rb


puts "Seeding categories and metrics..."

categories = [
  { name: "Volumetrics", description: "Metrics related to volume tracking." },
  { name: "TAT", description: "Turnaround time performance metrics." },
  { name: "Financial", description: "Key financial indicators." },
  { name: "Platform", description: "Platform usage and performance metrics." }
]

categories.each do |cat_attrs|
  category = Reports::Category.find_or_create_by!(name: cat_attrs[:name], report: Report.first) do |c|
    c.description = cat_attrs[:description]
  end

  puts "✅ Category: #{category.name}"

  # Add 5 example metrics for each category
  5.times do |i|
    metric_name = "#{category.name} Metric #{i + 1}"
    metric_description = "Description for #{metric_name}"

    Reports::Metric.find_or_create_by!(
      name: metric_name,
      category: category,
      report: Report.first
    ) do |metric|
      metric.description = metric_description
      metric.current_value = rand(1000..5000)
      metric.previous_value = rand(1000..5000)
    end

    puts "  ➜ Metric: #{metric_name}"
  end
end

puts "✅ Done seeding!"

