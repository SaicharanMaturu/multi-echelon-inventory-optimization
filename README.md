# Multi-Echelon Inventory Optimization (MEIO)
### Interactive Educational Presentation & Simulation Platform

A visual, interactive supply chain educational presentation and mathematical simulator built for operations research students, supply chain analysts, and enterprise leaders.

---

## 🚀 Quick Start

To launch the interactive presentation locally:

```bash
# Navigate to the project directory
cd "C:\Users\SAI CHARAN\.gemini\antigravity\scratch\multi_echelon_inventory"

# Start the development server
npm run dev
```

Then open your browser to `http://localhost:3000` (or the port indicated in your terminal).

To create a production build:
```bash
npm run build
npm run preview
```

---

## 📐 Mathematical Model & Case Study (Stride Footwear Inc.)

### Network Parameters
- **Tier-1 Supplier**: 2-week production lead time.
- **Central Warehouse (Echelon 2)**: Initial Stock = 400 pairs, Lead Time = 2 weeks.
- **Retailer A (Downtown Flagship)**: Initial Stock = 150 pairs, Mean Demand = 100 pairs/wk, $\sigma_A = 20$, Lead Time = 1 week.
- **Retailer B (Westside Outlet)**: Initial Stock = 70 pairs, Mean Demand = 60 pairs/wk, $\sigma_B = 15$, Lead Time = 1 week.
- **Target Cycle Service Level**: $95\%$ ($Z = 1.65$).

### Key Mathematical Equations

1. **Safety Stock ($SS$)**:
   $$SS = Z \times \sigma \times \sqrt{L}$$
   - **Retailer A**: $1.65 \times 20 \times \sqrt{1} = 33 \text{ pairs}$
   - **Retailer B**: $1.65 \times 15 \times \sqrt{1} = 25 \text{ pairs}$
   - **Warehouse (Risk Pooling)**:
     $$\mu_W = 100 + 60 = 160 \text{ pairs/week}$$
     $$\sigma_W = \sqrt{20^2 + 15^2} = \sqrt{400 + 225} = \sqrt{625} = 25 \text{ pairs/week}$$
     $$SS_W = 1.65 \times 25 \times \sqrt{2} = 58 \text{ pairs}$$

2. **Reorder Point ($ROP$)**:
   $$ROP = (\text{Mean Demand} \times L) + SS$$
   - **Retailer A**: $100 \times 1 + 33 = 133 \text{ pairs}$
   - **Retailer B**: $60 \times 1 + 25 = 85 \text{ pairs}$
   - **Warehouse**: $160 \times 2 + 58 = 378 \text{ pairs}$

3. **Order-Up-To Target ($T$)**:
   $$T = 2 \times \text{Mean Demand} + SS$$
   - **Retailer A Target**: $2 \times 100 + 33 = 233 \text{ pairs}$
   - **Retailer B Target**: $2 \times 60 + 25 = 145 \text{ pairs}$
   - **Warehouse Target**: $2 \times 160 + 58 = 378 \text{ pairs}$

---

## 🖥️ Presentation Sections

1. **Slide 1 – Project Introduction**: Animated network visual and MEIO core value proposition.
2. **Slide 2 – What is the Problem?**: Overstocking, stockouts, and the upstream bullwhip effect.
3. **Slide 3 – Understanding the Three Echelons**: Upstream supplier $\to$ Central warehouse $\to$ Retailers $\to$ Customers.
4. **Slide 4 – Real-World Case Study**: Stride Footwear network baseline parameters.
5. **Slide 5 – Important Inventory Concepts**: Visual breakdown of $\sigma$, $L$, $SS$, $H$, $S$, $C_s$, and $ROP$.
6. **Slide 6 – Mathematical Calculations**: Step-by-step formula derivations and the Risk Pooling effect.
7. **Slide 7 – Complete Interactive Demonstration**: Full inventory simulator with demand deduction, ROP triggers, warehouse dispatch, supplier PO, and in-transit lead time pipeline visualization.
8. **Slide 8 – Cost Optimization**: Interactive trade-off calculator ($TC = H + S + C_s$) and Recharts convex curve.
9. **Slide 9 – Performance Evaluation**: Siloed vs. MEIO simulated comparative results with grouped bar charts.
10. **Slide 10 – Conclusion**: Strategic executive summary ending with *"Right Inventory. Right Location. Right Time."*

---

## ⌨️ Navigation Shortcuts

- `[→]` or `[Space]` or `[PageDown]`: Next Slide
- `[←]` or `[PageUp]`: Previous Slide
- `[F]`: Toggle Fullscreen Presentation Mode
- `[Escape]`: Close Slide Navigator Drawer / Exit Fullscreen
