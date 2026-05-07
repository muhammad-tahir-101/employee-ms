import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from "recharts";

const DashboardCharts = () => {

  const [stats, setStats] = useState({
    admins: 0,
    employees: 0,
    salary: 0
  });

  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [
        adminRes,
        employeeRes,
        salaryRes
      ] = await Promise.all([
        axios.get("http://localhost:3000/auth/admin_count"),
        axios.get("http://localhost:3000/auth/employee_count"),
        axios.get("http://localhost:3000/auth/salary_count")
      ]);

      const admins = adminRes.data.Result[0].admin;
      const employees = employeeRes.data.Result[0].employee;
      const salary = salaryRes.data.Result[0].salary;

      setStats({ admins, employees, salary });

      // chart data
      setChartData([
        { name: "Admins", value: admins },
        { name: "Employees", value: employees },
        { name: "Salary", value: salary }
      ]);

    } catch (err) {
      console.log(err);
    }
  };

  const COLORS = ["#0d6efd", "#198754", "#ffc107"];

  return (
    <div className="container-fluid mt-4">

      {/* Cards */}
      <div className="row g-3 mb-4">

        <div className="col-12 col-md-4">
          <div className="card shadow-sm p-3 text-center">
            <h6>Admins</h6>
            <h3>{stats.admins}</h3>
          </div>
        </div>

        <div className="col-12 col-md-4">
          <div className="card shadow-sm p-3 text-center">
            <h6>Employees</h6>
            <h3>{stats.employees}</h3>
          </div>
        </div>

        <div className="col-12 col-md-4">
          <div className="card shadow-sm p-3 text-center">
            <h6>Total Salary</h6>
            <h3>Rs {stats.salary}</h3>
          </div>
        </div>

      </div>

      {/* Charts */}
      <div className="row g-4">

        {/* Bar Chart */}
        <div className="col-12 col-lg-6">
          <div className="card shadow-sm p-3">
            <h5 className="text-center mb-3">System Overview</h5>

            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" />
              </BarChart>
            </ResponsiveContainer>

          </div>
        </div>

        {/* Pie Chart */}
        <div className="col-12 col-lg-6">
          <div className="card shadow-sm p-3">
            <h5 className="text-center mb-3">Distribution</h5>

            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={chartData}
                  dataKey="value"
                  outerRadius={100}
                  label
                >
                  {chartData.map((entry, index) => (
                    <Cell key={index} fill={COLORS[index]} />
                  ))}
                </Pie>
                <Legend />
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>

          </div>
        </div>

      </div>

    </div>
  );
};

export default DashboardCharts;