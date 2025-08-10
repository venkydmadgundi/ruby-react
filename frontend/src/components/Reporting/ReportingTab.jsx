import React, { useState, useEffect } from "react";
import { DropDownList } from "smart-webcomponents-react/dropdownlist";
import { Grid } from "smart-webcomponents-react/grid";
import { Chart } from "smart-webcomponents-react/chart";
import "smart-webcomponents-react/source/styles/smart.default.css";
import GridMetricCard from "./GridMetricCard";
import Typewriter from "./Typewriter"
import ToggleButton from "./ToggleButton"
import UserList from "./UserList"
import EmailForm  from "./EmailForm"
import SearchList from "./SearchList"
import TodoList from "./TodoList"
import GitHubRepos from "./GitHubRepos"
import DynamicForm from "./DynamicForm"
import Pagination from "./Pagination"
import useFetch from "./useFetch"

const ReportingTab = () => {
  const [period, setPeriod] = useState("Month");
  const [category, setCategory] = useState("Volumetrics");
  const [metrics, setMetrics] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:3000/api/v1/reports?period=${period}&category=${category}`)
      .then((res) => res.json())
      .then((data) => setMetrics(data));
  }, [period, category]);

  const periodOptions = ["Year", "Month", "Week", "Day"];
  const categoryOptions = ["Volumetrics", "TAT", "Financial", "Platform"];

  const columns = [
    { label: "ID", dataField: "id", dataType: "number" },
    { label: "Metric Name", dataField: "name", dataType: "string" },
    { label: "Description", dataField: "description", dataType: "string" },
    { label: "Category", dataField: "category_name", dataType: "string" },
    { label: "Current Value", dataField: "current_value", dataType: "number" },
    { label: "Previous Value", dataField: "previous_value", dataType: "number" }
  ];

  const chartData = metrics.map(m => ({
    Metric: m.name,
    Value: m.current_value
  }));

  const chartSettings = {
    caption: "Metric Graph",
    description: "",
    showLegend: true,
    dataSource: chartData,
    xAxis: {
      dataField: "Metric",
      gridLines: { visible: true }
    },
    valueAxis: {
      title: { text: "Value" },
      gridLines: { visible: true }
    },
    seriesGroups: [
      {
        type: "column",
        series: [{ dataField: "Value", displayText: "Current Value" }]
      }
    ]
  };

  return (
    <div className="reporting-container">
      <h1>
        <i className="fa-solid fa-chart-line"></i> Reporting
      </h1>

      {/* <DropDownList
        dataSource={periodOptions}
        selectedIndexes={[periodOptions.indexOf(period)]}
        onChange={(e) => setPeriod(e.detail.value)}
        placeholder="Select Period"
      />

      <DropDownList
        dataSource={categoryOptions}
        selectedIndexes={[categoryOptions.indexOf(category)]}
        onChange={(e) => setCategory(e.detail.value)}
        placeholder="Select Category"
      />

      {/* <div className="grid grid-cols-3 gap-4 my-4">
        {metrics.map((metric) => (
          <div key={metric.id} className="border p-4 shadow">
            <h2>{metric.name}</h2>
            <p>{metric.description}</p>
            <p>Current: {metric.current_value}</p>
            <p>Previous: {metric.previous_value}</p>
          </div>
        ))}
      </div> */}

      {/* <div className="grid grid-cols-3 gap-4 my-4">
        {metrics.map((metric) => (
          <GridMetricCard
            name={metric.name}
            description={metric.description}
            category={metric.category_name}
            currentValue={metric.current_value}
            previousValue={metric.previous_value}
          />
        ))}
      </div> */}

      {/* <div className="grid grid-cols-3 gap-4 my-4">
        <MetricGrid metrics={metrics} />
      </div> */}

      {/* <Grid
        dataSource={metrics}
        columns={columns}
        sorting={{ enabled: true }}
        filtering={{ enabled: true }}
        selection={{ enabled: true }}
      />

      <Chart {...chartSettings} /> */}

      {/* <Typewriter text="Welcome to Typewriter"></Typewriter>

      <ToggleButton></ToggleButton>
      <UserList></UserList>
      <EmailForm></EmailForm> */}
      {/* <SearchList></SearchList>
      <TodoList></TodoList>
      <GitHubRepos></GitHubRepos> */}
      <DynamicForm></DynamicForm>
      <Pagination></Pagination>
      <useFetch></useFetch>
      


    </div>
  );
};

export default ReportingTab;
