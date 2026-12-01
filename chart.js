const Month = ["Feb", "Mar","Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"]
const TotalMoney = [50,120,70,110,150,100,220,280,140,310]
const TotalFood = [20,60,30,50,75,45,95,125,70,135]

//Money donation chart
new Chart("moneyChart", {
    type: "line",
    data: {
        labels: Month,
        datasets: [{
            label: "Monthly Donations",
            backgroundColor: "#DDE8F9",
            borderColor: "#5A8BDE",
            borderWidth: 3,
            data: TotalMoney,
            pointRadius: 0
        }]
    },
    options: {
        responsive: true,
        plugins: {
            legend: {display: false}
        },
        scales: {
            x: {grid: {display: false}},
            y: {display: false}
        }
    }
});

// Food Donation chart
new Chart("foodChart", {
    type: "line", 
    data: {
       labels: Month,
        datasets: [{
            label: "Monthly Donations",
            backgroundColor: "#E4F0DA",
            borderColor: "#96CB70",
            borderWidth: 3,
            data: TotalFood,
            pointRadius: 0
        }] 
    },
    options: {
        responsive: true,
        plugins: {
            legend: {display: false}
        },
        scales: {
            x: {grid: {display: false}},
            y: {display: false}
        }
    }
})