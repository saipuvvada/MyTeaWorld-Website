/**
 * Interactive Brewing Guide Logic
 * Handles animation of temperature readouts and swapping data based on tea type
 */

document.addEventListener('DOMContentLoaded', () => {

    const teaData = {
        green: {
            title: "Japanese Green Teas",
            description: "Green teas are unoxidized and extremely delicate. Boiling water will scald the leaves and draw out bitter tannins. Use cooler water to extract sweet, umami notes.",
            tempText: "175°F (80°C)",
            tempNum: 175,
            time: "1.5 - 2 mins",
            ratio: "3g / 8oz",
            infusions: "Up to 3",
            color: "#4a7c59" // Sage Green
        },
        white: {
            title: "White & Silver Needle",
            description: "The least processed of all teas, composed entirely of baby buds. It requires gentle heat to slowly coax out its subtle floral, melon, and honey notes without destroying them.",
            tempText: "185°F (85°C)",
            tempNum: 185,
            time: "3 - 5 mins",
            ratio: "4g / 8oz (Fluffy)",
            infusions: "Up to 4",
            color: "#999999" // Silver/Grey
        },
        oolong: {
            title: "Oolong Teas",
            description: "Semi-oxidized and intricately rolled. Oolongs need hotter water to penetrate the tightly rolled leaves and unfurl them, releasing complex, aromatic profiles ranging from floral to roasted.",
            tempText: "195°F (90°C)",
            tempNum: 195,
            time: "3 - 4 mins",
            ratio: "5g / 8oz",
            infusions: "Up to 6",
            color: "#b0891d" // Warm Gold
        },
        black: {
            title: "Black & Pu'erh Teas",
            description: "Fully oxidized, robust, and highly structured. These sturdy leaves require boiling or near-boiling water to fully extract their deep malt, cocoa, and earthy tannins.",
            tempText: "205°F (96°C)",
            tempNum: 205,
            time: "4 - 5 mins",
            ratio: "3g / 8oz",
            infusions: "Up to 3",
            color: "#333333" // Charcoal
        }
    };

    // DOM Elements
    const tabs = document.querySelectorAll('.tea-tab');
    const titleNode = document.getElementById('teaTitle');
    const descNode = document.getElementById('teaDescription');
    const tempNumNode = document.getElementById('tempValue');

    // Spec Nodes
    const valTemp = document.getElementById('specTemp');
    const valTime = document.getElementById('specTime');
    const valRatio = document.getElementById('specRatio');
    const valInfusions = document.getElementById('specInfusions');

    const kettleSVG = document.querySelector('.kettle path');

    // Utility: Animate Number Counter
    function animateValue(obj, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            obj.innerHTML = Math.floor(progress * (end - start) + start);
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }

    function switchTeaType(typeId) {
        const data = teaData[typeId];
        if (!data) return;

        // 1. Update text content with a quick fade
        const metricsPanel = document.querySelector('.metrics-panel');
        metricsPanel.classList.add('fade-transition');

        setTimeout(() => {
            titleNode.textContent = data.title;
            descNode.textContent = data.description;

            valTemp.textContent = data.tempText;
            valTime.textContent = data.time;
            valRatio.textContent = data.ratio;
            valInfusions.textContent = data.infusions;

            metricsPanel.classList.remove('fade-transition');
            metricsPanel.classList.add('fade-in');
            setTimeout(() => metricsPanel.classList.remove('fade-in'), 300);
        }, 300);

        // 2. Animate Temperature Number
        const currentTemp = parseInt(tempNumNode.textContent) || 175;
        animateValue(tempNumNode, currentTemp, data.tempNum, 800);

        // 3. Change kettle color based on tea type
        kettleSVG.style.transition = "fill 0.8s ease";
        kettleSVG.style.fill = data.color;
    }

    // Attach Listeners
    tabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            // Remove active from all
            tabs.forEach(t => t.classList.remove('active'));
            // Add to target
            e.target.classList.add('active');

            // Trigger switch
            switchTeaType(e.target.dataset.type);
        });
    });

    // Initial Trigger for whatever is currently active on load (Green)
    switchTeaType('green');
});
