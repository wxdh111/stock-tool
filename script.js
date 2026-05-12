// 模拟股票数据
const stockData = [
    {code: "600519", name: "贵州茅台", concepts: ["白酒", "消费"]},
    {code: "300750", name: "宁德时代", concepts: ["新能源", "电池"]},
    {code: "000001", name: "平安银行", concepts: ["金融", "银行"]},
    {code: "002594", name: "比亚迪", concepts: ["新能源", "电池", "汽车"]}
];

// 点击搜索按钮执行的操作
document.getElementById('searchBtn').addEventListener('click', function() {
    const keyword = document.getElementById('keyword').value.trim();
    const resultList = document.getElementById('resultList');
    resultList.innerHTML = ''; // 先清空结果

    if (!keyword) return alert("请输入关键词");

    const results = stockData.filter(stock => 
        stock.concepts.some(concept => concept.includes(keyword))
    );

    if (results.length === 0) {
        resultList.innerHTML = '<li>未找到相关股票</li>';
    } else {
        results.forEach(stock => {
            const li = document.createElement('li');
            li.textContent = `${stock.code} - ${stock.name} [${stock.concepts.join(', ')}]`;
            resultList.appendChild(li);
        });
    }
});