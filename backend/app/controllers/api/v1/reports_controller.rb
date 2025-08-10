class Api::V1::ReportsController < ApplicationController
  def index
    # period = params[:period] || 'month'
    # category = params[:category]
    # category_name = params[:category].to_s.downcase
    # category = Category.where('LOWER(name) = ?', category_name).first

    # @metrics = Metric.where(category: category).includes(:category)

    @metrics = Metric.all.includes(:category)
    # @metrics = Metric.includes(:category).where(category: { name: params[:category] })

    # render json: @metrics.as_json(
    #   only: [:id, :name, :description, :current_value, :previous_value, :created_at, :updated_at],
    #   methods: [:category_name]
    # )

    render json: @metrics.map { |m|
    {
      id: m.id,
      name: m.name,
      description: m.description,
      category_name: m.category&.name,
      current_value: m.current_value,
      previous_value: m.previous_value
    }
  }

    # render json: @metrics

    # respond_to do |format|
    #   format.json { render json: @metrics }
    #   format.csv { send_data @metrics.to_csv }
    #   format.pdf { send_data generate_pdf(@metrics) }
    # end
  end
end
