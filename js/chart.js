const ctx = document.getElementById("chart");

const chart = new Chart(ctx, {
  type: "bar",
  data: {
    labels: ["Pemasukan", "Pengeluaran"],
    datasets: [{
      data: [0, 0],
      backgroundColor: ["#4CAF50", "#F44336"]
    }]
  }
});

window.updateChart = (income, expense) => {
  chart.data.datasets[0].data = [income, expense];
  chart.update();
};
