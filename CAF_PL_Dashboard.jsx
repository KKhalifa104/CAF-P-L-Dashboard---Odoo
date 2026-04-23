import { useState, useRef, useEffect } from "react";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, ReferenceLine, PieChart, Pie, Legend } from "recharts";

// ─── DATA ────────────────────────────────────────────────────────────────────
const MTD_DATA = [
  { branch: "Kaifan", sales: 29384.51, cogs: -7149.94, cogsP: 24.33, margin: 22234.57, marginP: 75.67, expenses: -9794.38, rent: -6750, ebitda: 5690.19, ebitdaP: 19.36, depreciation: -1058.71, netProfit: 4631.48, ads: 947.89, type: "Store" },
  { branch: "Marina Mall", sales: 28768.09, cogs: -7310.11, cogsP: 25.41, margin: 21457.98, marginP: 74.59, expenses: -4508.06, rent: -4636, ebitda: 12313.92, ebitdaP: 42.80, depreciation: -813.06, netProfit: 11500.86, ads: 928.00, type: "Store" },
  { branch: "Sabahsalem", sales: 25054.46, cogs: -6898.99, cogsP: 27.54, margin: 18155.47, marginP: 72.46, expenses: -7675.99, rent: -2300, ebitda: 8179.48, ebitdaP: 32.65, depreciation: -341.33, netProfit: 7838.15, ads: 808.21, type: "Store" },
  { branch: "Catering & Events", sales: 20191.24, cogs: -4166.85, cogsP: 20.64, margin: 16024.39, marginP: 79.36, expenses: -16119.95, rent: -1555, ebitda: -1650.56, ebitdaP: -8.17, depreciation: -2066.63, netProfit: -3717.18, ads: 651.33, type: "Store" },
  { branch: "Jahra", sales: 19917.61, cogs: -5516.67, cogsP: 27.70, margin: 14400.94, marginP: 72.30, expenses: -8493.46, rent: -4000, ebitda: 1907.48, ebitdaP: 9.58, depreciation: -1326.72, netProfit: 580.75, ads: 642.50, type: "Store" },
  { branch: "The Lane", sales: 19877.43, cogs: -5685.25, cogsP: 28.60, margin: 14192.18, marginP: 71.40, expenses: -6144.69, rent: -4310, ebitda: 3737.48, ebitdaP: 18.80, depreciation: -569.26, netProfit: 3168.23, ads: 641.21, type: "Store" },
  { branch: "Qurain", sales: 19727.12, cogs: -5008.35, cogsP: 25.39, margin: 14718.77, marginP: 74.61, expenses: -6262.63, rent: -3800, ebitda: 4656.14, ebitdaP: 23.60, depreciation: -240.33, netProfit: 4415.81, ads: 636.36, type: "Store" },
  { branch: "Al Nasser - Ardiya", sales: 19509.86, cogs: -5066.04, cogsP: 25.97, margin: 14443.82, marginP: 74.03, expenses: -7715.41, rent: -6600, ebitda: 128.41, ebitdaP: 0.66, depreciation: -2567.64, netProfit: -2439.22, ads: 629.35, type: "Store" },
  { branch: "Salmiya", sales: 16460.46, cogs: -4404.92, cogsP: 26.76, margin: 12055.54, marginP: 73.24, expenses: -5406.78, rent: -3000, ebitda: 3648.76, ebitdaP: 22.17, depreciation: -2538.69, netProfit: 1110.07, ads: 530.98, type: "Store" },
  { branch: "360 Mall", sales: 15615.48, cogs: -3912.74, cogsP: 25.06, margin: 11702.74, marginP: 74.94, expenses: -3092.40, rent: -2165.14, ebitda: 6445.20, ebitdaP: 41.27, depreciation: -1639.72, netProfit: 4805.48, ads: 503.73, type: "Store" },
  { branch: "Alassimamall Roof top", sales: 13640.54, cogs: -3852.33, cogsP: 28.24, margin: 9788.21, marginP: 71.76, expenses: -5217.81, rent: -1591, ebitda: 2979.40, ebitdaP: 21.84, depreciation: -1752.51, netProfit: 1226.89, ads: 440.02, type: "Store" },
  { branch: "Daralshifa", sales: 13488.83, cogs: -4053.29, cogsP: 30.05, margin: 9435.54, marginP: 69.95, expenses: -3729.13, rent: -4566.54, ebitda: 1139.88, ebitdaP: 8.45, depreciation: -403.97, netProfit: 735.91, ads: 435.12, type: "Store" },
  { branch: "Arena", sales: 12971.65, cogs: -3095.00, cogsP: 23.86, margin: 9876.65, marginP: 76.14, expenses: -579.96, rent: -1993.43, ebitda: 7303.26, ebitdaP: 56.30, depreciation: -152.57, netProfit: 7150.69, ads: 418.44, type: "Store" },
  { branch: "Khiran Mall", sales: 12862.58, cogs: -3101.83, cogsP: 24.12, margin: 9760.75, marginP: 75.88, expenses: -3125.86, rent: -2674.84, ebitda: 3960.04, ebitdaP: 30.79, depreciation: -1438.13, netProfit: 2521.91, ads: 414.92, type: "Store" },
  { branch: "Qortuba", sales: 12267.91, cogs: -3595.69, cogsP: 29.31, margin: 8672.22, marginP: 70.69, expenses: -5598.94, rent: -1500, ebitda: 1573.28, ebitdaP: 12.82, depreciation: -145.97, netProfit: 1427.31, ads: 395.74, type: "Store" },
  { branch: "Warehouse Mall", sales: 8224.63, cogs: -2278.85, cogsP: 27.71, margin: 5945.78, marginP: 72.29, expenses: -2543.37, rent: -3392.47, ebitda: 9.95, ebitdaP: 0.12, depreciation: -1479.25, netProfit: -1469.31, ads: 265.31, type: "Store" },
  { branch: "Crystal", sales: 7507.73, cogs: -2134.28, cogsP: 28.43, margin: 5373.45, marginP: 71.57, expenses: -2961.69, rent: -1250, ebitda: 1161.76, ebitdaP: 15.47, depreciation: -259.68, netProfit: 902.09, ads: 242.18, type: "Store" },
  { branch: "SabahHospital", sales: 6691.92, cogs: -1309.07, cogsP: 19.56, margin: 5382.86, marginP: 80.44, expenses: -2309.66, rent: -520, ebitda: 2553.19, ebitdaP: 38.15, depreciation: -5.49, netProfit: 2547.70, ads: 215.87, type: "Store" },
  { branch: "AUM", sales: 5987.72, cogs: -1936.05, cogsP: 32.33, margin: 4051.67, marginP: 67.67, expenses: -1744.73, rent: 0, ebitda: 2306.94, ebitdaP: 38.53, depreciation: -139.34, netProfit: 2167.59, ads: 193.15, type: "Store" },
  { branch: "Alkout", sales: 4419.79, cogs: -1187.77, cogsP: 26.87, margin: 3232.02, marginP: 73.13, expenses: -1408.94, rent: -1750, ebitda: 73.08, ebitdaP: 1.65, depreciation: -54.35, netProfit: 18.73, ads: 142.57, type: "Store" },
  { branch: "Roastery", sales: 3787.50, cogs: -2530.67, cogsP: 66.82, margin: 1256.83, marginP: 33.18, expenses: -2499.28, rent: 0, ebitda: -1242.45, ebitdaP: -32.80, depreciation: -469.17, netProfit: -1711.61, ads: 122.18, type: "Store" },
  { branch: "AIU", sales: 2168.95, cogs: -615.11, cogsP: 28.36, margin: 1553.84, marginP: 71.64, expenses: -826.41, rent: -500, ebitda: 227.43, ebitdaP: 10.49, depreciation: -137.19, netProfit: 90.24, ads: 69.97, type: "Store" },
  { branch: "KNCC", sales: 1398.25, cogs: -944.32, cogsP: 67.54, margin: 453.93, marginP: 32.46, expenses: 0, rent: 0, ebitda: 453.93, ebitdaP: 32.46, depreciation: 0, netProfit: 453.93, ads: 45.10, type: "Store" },
  { branch: "Sulaibiya Warehouse", sales: 0, cogs: -199.12, cogsP: 0, margin: -199.12, marginP: 0, expenses: 5621.39, rent: -7182.50, ebitda: -1760.23, ebitdaP: 0, depreciation: -1004.99, netProfit: -2765.22, ads: 0, type: "Support" },
  { branch: "HO CAF", sales: 0, cogs: 0, cogsP: 0, margin: 0, marginP: 0, expenses: -60950.30, rent: -2400, ebitda: -52346.27, ebitdaP: 0, depreciation: -1442.89, netProfit: -53789.16, ads: 0, type: "Support" },
  { branch: "Brewing", sales: 0, cogs: -126.68, cogsP: 0, margin: -126.68, marginP: 0, expenses: -2609.31, rent: 0, ebitda: -2735.99, ebitdaP: 0, depreciation: -56.37, netProfit: -2792.35, ads: 0, type: "Support" },
];

const YTD_DATA = [
  { branch: "Sabahsalem", sales: 70878.68, cogs: -18284.78, cogsP: 25.80, margin: 52593.90, marginP: 74.20, expenses: -22562.84, rent: -6900, ebitda: 23131.07, ebitdaP: 32.63, depreciation: -1023.997, netProfit: 22107.07, type: "Store" },
  { branch: "Kaifan", sales: 70550.15, cogs: -16773.15, cogsP: 23.77, margin: 53777.00, marginP: 76.23, expenses: -23896.55, rent: -20250, ebitda: 9630.45, ebitdaP: 13.65, depreciation: -3176.15, netProfit: 6454.30, type: "Store" },
  { branch: "Marina Mall", sales: 68658.96, cogs: -16283.18, cogsP: 23.72, margin: 52375.78, marginP: 76.28, expenses: -11972.78, rent: -13908, ebitda: 26495.00, ebitdaP: 38.59, depreciation: -2439.18, netProfit: 24055.82, type: "Store" },
  { branch: "Al Nasser - Ardiya", sales: 67221.90, cogs: -16750.59, cogsP: 24.92, margin: 50471.30, marginP: 75.08, expenses: -25242.50, rent: -19800, ebitda: 5428.80, ebitdaP: 8.08, depreciation: -7691.94, netProfit: -2263.14, type: "Store" },
  { branch: "Jahra", sales: 63432.76, cogs: -16548.60, cogsP: 26.09, margin: 46884.16, marginP: 73.91, expenses: -25312.77, rent: -12000, ebitda: 9571.39, ebitdaP: 15.09, depreciation: -3968.92, netProfit: 5602.47, type: "Store" },
  { branch: "Qurain", sales: 57523.59, cogs: -13800.33, cogsP: 23.99, margin: 43723.26, marginP: 76.01, expenses: -18830.05, rent: -11400, ebitda: 13493.21, ebitdaP: 23.46, depreciation: -720.99, netProfit: 12772.22, type: "Store" },
  { branch: "The Lane", sales: 51532.80, cogs: -13475.37, cogsP: 26.15, margin: 38057.43, marginP: 73.85, expenses: -16507.78, rent: -12930, ebitda: 8619.65, ebitdaP: 16.73, depreciation: -1697.65, netProfit: 6921.99, type: "Store" },
  { branch: "Salmiya", sales: 44140.09, cogs: -11543.65, cogsP: 26.15, margin: 32596.44, marginP: 73.85, expenses: -15787.63, rent: -9000, ebitda: 7808.81, ebitdaP: 17.69, depreciation: -7635.08, netProfit: 173.73, type: "Store" },
  { branch: "Catering & Events", sales: 38853.39, cogs: -7079.78, cogsP: 18.22, margin: 31773.61, marginP: 81.78, expenses: -46845.85, rent: -2860, ebitda: -17932.23, ebitdaP: -46.15, depreciation: -6713.41, netProfit: -24645.64, type: "Store" },
  { branch: "360 Mall", sales: 35160.38, cogs: -8616.69, cogsP: 24.51, margin: 26543.69, marginP: 75.49, expenses: -8545.72, rent: -5384.66, ebitda: 12613.31, ebitdaP: 35.87, depreciation: -4919.16, netProfit: 7694.15, type: "Store" },
  { branch: "Qortuba", sales: 35029.59, cogs: -9584.29, cogsP: 27.36, margin: 25445.30, marginP: 72.64, expenses: -15320.77, rent: -4500, ebitda: 5624.53, ebitdaP: 16.06, depreciation: -437.92, netProfit: 5186.61, type: "Store" },
  { branch: "Daralshifa", sales: 34896.26, cogs: -10035.11, cogsP: 28.76, margin: 24861.15, marginP: 71.24, expenses: -9935.44, rent: -11367.40, ebitda: 3558.31, ebitdaP: 10.20, depreciation: -1211.89, netProfit: 2346.42, type: "Store" },
  { branch: "Alassimamall Roof top", sales: 27655.72, cogs: -7854.71, cogsP: 28.40, margin: 19801.02, marginP: 71.60, expenses: -12063.69, rent: -4473, ebitda: 3264.32, ebitdaP: 11.80, depreciation: -5282.91, netProfit: -2018.59, type: "Store" },
  { branch: "Khiran Mall", sales: 24252.54, cogs: -6094.52, cogsP: 25.13, margin: 18158.02, marginP: 74.87, expenses: -7439.03, rent: -8024.52, ebitda: 2694.46, ebitdaP: 11.11, depreciation: -4314.40, netProfit: -1619.94, type: "Store" },
  { branch: "Crystal", sales: 23301.00, cogs: -7174.24, cogsP: 30.79, margin: 16126.76, marginP: 69.21, expenses: -8822.09, rent: -3750, ebitda: 3554.67, ebitdaP: 15.26, depreciation: -779.03, netProfit: 2775.64, type: "Store" },
  { branch: "Warehouse Mall", sales: 20739.63, cogs: -5699.84, cogsP: 27.48, margin: 15039.79, marginP: 72.52, expenses: -7085.85, rent: -10177.41, ebitda: -2223.48, ebitdaP: -10.72, depreciation: -4437.76, netProfit: -6661.24, type: "Store" },
  { branch: "Arena", sales: 18551.50, cogs: -4849.77, cogsP: 26.14, margin: 13701.73, marginP: 73.86, expenses: -1082.92, rent: -2830.40, ebitda: 9788.40, ebitdaP: 52.76, depreciation: -457.70, netProfit: 9330.70, type: "Store" },
  { branch: "Roastery", sales: 13024.21, cogs: -8360.36, cogsP: 64.19, margin: 4663.85, marginP: 35.81, expenses: -8167.56, rent: 0, ebitda: 258.56, ebitdaP: 1.99, depreciation: -1407.50, netProfit: -1148.94, type: "Store" },
  { branch: "SabahHospital", sales: 12943.15, cogs: -2654.23, cogsP: 20.51, margin: 10288.92, marginP: 79.49, expenses: -4976.27, rent: -1560, ebitda: 3752.64, ebitdaP: 28.99, depreciation: -16.47, netProfit: 3736.17, type: "Store" },
  { branch: "Alkout", sales: 11772.39, cogs: -2929.45, cogsP: 24.88, margin: 8842.93, marginP: 75.12, expenses: -4030.86, rent: -5250, ebitda: -437.93, ebitdaP: -3.72, depreciation: -129.72, netProfit: -567.65, type: "Store" },
  { branch: "AUM", sales: 10354.55, cogs: -3632.57, cogsP: 35.08, margin: 6721.98, marginP: 64.92, expenses: -4089.25, rent: 0, ebitda: 2632.73, ebitdaP: 25.43, depreciation: -418.03, netProfit: 2214.70, type: "Store" },
  { branch: "AIU", sales: 5465.00, cogs: -1532.55, cogsP: 28.04, margin: 3932.45, marginP: 71.96, expenses: -2351.33, rent: -1000, ebitda: 581.12, ebitdaP: 10.63, depreciation: -411.58, netProfit: 169.54, type: "Store" },
  { branch: "KNCC", sales: 5035.45, cogs: -2818.94, cogsP: 55.98, margin: 2216.51, marginP: 44.02, expenses: 0, rent: 0, ebitda: 2216.51, ebitdaP: 44.02, depreciation: 0, netProfit: 2216.51, type: "Store" },
  { branch: "Sulaibiya Warehouse", sales: 0, cogs: -2225.70, cogsP: 0, margin: -2225.70, marginP: 0, expenses: 17253.82, rent: -21547.50, ebitda: -6519.38, ebitdaP: 0, depreciation: -2937.33, netProfit: -9456.71, type: "Support" },
  { branch: "HO CAF", sales: 0, cogs: 0, cogsP: 0, margin: 0, marginP: 0, expenses: -177264.62, rent: -2400, ebitda: -149728.10, ebitdaP: 0, depreciation: -4378.41, netProfit: -154106.52, type: "Support" },
  { branch: "Brewing", sales: 0, cogs: -18.85, cogsP: 0, margin: -18.85, marginP: 0, expenses: -6306.59, rent: 0, ebitda: -6325.44, ebitdaP: 0, depreciation: -169.10, netProfit: -6494.54, type: "Support" },
];

const SALES_COMP = [
  { branch: "Kaifan", jan26: 29384.51, jan25: 31641.72, feb26: 20907.58, feb25: 28259.05, mar26: 20258.06, mar25: 21228.59 },
  { branch: "Marina Mall", jan26: 28768.09, jan25: 30162.91, feb26: 19874.65, feb25: 26818.80, mar26: 20016.23, mar25: 21199.36 },
  { branch: "Sabahsalem", jan26: 25054.46, jan25: 23280.22, feb26: 20094.65, feb25: 20923.15, mar26: 25729.58, mar25: 24993.23 },
  { branch: "Jahra", jan26: 19917.61, jan25: 15277.39, feb26: 17499.72, feb25: 23313.04, mar26: 26015.43, mar25: 24247.22 },
  { branch: "The Lane", jan26: 19877.43, jan25: 15271.37, feb26: 14067.15, feb25: 15923.40, mar26: 17588.22, mar25: 20309.39 },
  { branch: "Al Nasser - Ardiya", jan26: 19509.86, jan25: 19481.29, feb26: 20822.85, feb25: 20711.43, mar26: 26889.19, mar25: 32018.03 },
  { branch: "Qurain", jan26: 19727.12, jan25: 18869.12, feb26: 16460.10, feb25: 18461.76, mar26: 21336.36, mar25: 18155.25 },
  { branch: "Catering & Events", jan26: 20191.24, jan25: 17346.98, feb26: 13431.15, feb25: 13606.60, mar26: 5231.00, mar25: 11879.00 },
  { branch: "Qortuba", jan26: 12267.91, jan25: 9912.36, feb26: 10172.48, feb25: 9552.10, mar26: 12589.20, mar25: 5779.17 },
  { branch: "Daralshifa", jan26: 13488.83, jan25: 15314.06, feb26: 11231.38, feb25: 14424.32, mar26: 10176.06, mar25: 8940.75 },
  { branch: "Alassimamall Roof top", jan26: 13640.54, jan25: 22840.92, feb26: 8124.11, feb25: 13731.77, mar26: 5891.07, mar25: 17503.22 },
  { branch: "360 Mall", jan26: 15615.48, jan25: 0, feb26: 9417.90, feb25: 5563.86, mar26: 10126.99, mar25: 7287.19 },
  { branch: "Khiran Mall", jan26: 12862.58, jan25: 11735.04, feb26: 5217.20, feb25: 9494.69, mar26: 6172.76, mar25: 4049.09 },
  { branch: "Salmiya", jan26: 16460.46, jan25: 0, feb26: 13394.55, feb25: 0, mar26: 14285.08, mar25: 0 },
  { branch: "Arena", jan26: 12971.65, jan25: 0, feb26: 5579.85, feb25: 13489.20, mar26: 0, mar25: 865.65 },
  { branch: "Crystal", jan26: 7507.73, jan25: 7378.53, feb26: 8085.81, feb25: 7418.40, mar26: 7707.46, mar25: 16527.49 },
  { branch: "Roastery", jan26: 3787.50, jan25: 132, feb26: 4827.32, feb25: 137, mar26: 4409.39, mar25: 48 },
  { branch: "Warehouse Mall", jan26: 8224.63, jan25: 8171.82, feb26: 5753.36, feb25: 8402.20, mar26: 6761.64, mar25: 1408.66 },
  { branch: "SabahHospital", jan26: 6691.92, jan25: 5477.13, feb26: 3526.02, feb25: 5756.14, mar26: 2725.21, mar25: 350.19 },
  { branch: "Alkout", jan26: 4419.79, jan25: 4018.56, feb26: 3222.17, feb25: 3756.77, mar26: 4130.42, mar25: 4293.00 },
  { branch: "AIU", jan26: 2168.95, jan25: 1171.55, feb26: 3296.05, feb25: 4048.94, mar26: 0, mar25: 0 },
  { branch: "KNCC", jan26: 1398.25, jan25: 0, feb26: 268.72, feb25: 0, mar26: 3368.48, mar25: 0 },
];

const RENT_DATA = [
  { branch: "Sulaibiya Warehouse", jan: 7182.5, feb: 7182.5, mar: 7182.5, total: 21547.5 },
  { branch: "Kaifan", jan: 6750, feb: 6750, mar: 6750, total: 20250 },
  { branch: "Al Nasser - Ardiya", jan: 6600, feb: 6600, mar: 6600, total: 19800 },
  { branch: "Marina Mall", jan: 4636, feb: 4636, mar: 4636, total: 13908 },
  { branch: "Daralshifa", jan: 4566.54, feb: 3670.21, mar: 3130.65, total: 11367.4 },
  { branch: "The Lane", jan: 4310, feb: 4310, mar: 4310, total: 12930 },
  { branch: "Jahra", jan: 4000, feb: 4000, mar: 4000, total: 12000 },
  { branch: "Qurain", jan: 3800, feb: 3800, mar: 3800, total: 11400 },
  { branch: "Warehouse Mall", jan: 3392.47, feb: 3392.47, mar: 3392.47, total: 10177.41 },
  { branch: "Salmiya", jan: 3000, feb: 3000, mar: 3000, total: 9000 },
  { branch: "Khiran Mall", jan: 2674.84, feb: 2674.84, mar: 2674.84, total: 8024.52 },
  { branch: "HO CAF", jan: 2400, feb: 0, mar: 0, total: 2400 },
  { branch: "Sabahsalem", jan: 2300, feb: 2300, mar: 2300, total: 6900 },
  { branch: "360 Mall", jan: 2165.14, feb: 1740.44, mar: 1479.08, total: 5384.66 },
  { branch: "Sabah Hospital", jan: 520, feb: 520, mar: 520, total: 1560 },
  { branch: "Crystal", jan: 1250, feb: 1250, mar: 1250, total: 3750 },
  { branch: "Alkout", jan: 1750, feb: 1750, mar: 1750, total: 5250 },
  { branch: "Arena", jan: 1993.43, feb: 0, mar: 836.97, total: 2830.40 },
  { branch: "Alassimamall Roof top", jan: 1591, feb: 1591, mar: 1291, total: 4473 },
  { branch: "AIU", jan: 500, feb: 500, mar: 0, total: 1000 },
  { branch: "Qortuba", jan: 1500, feb: 1500, mar: 1500, total: 4500 },
];

const COGS_YTD = [
  { branch: "Jahra", bevSales: 57958.58, bevPct: 82.12, ghSales: 10318.60, ghPct: 14.62, beanSales: 1827.20, beanPct: 2.59, merchSales: 472.10, merchPct: 0.67, totalGross: 70576.48, mktDisc: -6918.39 },
  { branch: "Sabahsalem", bevSales: 61721.45, bevPct: 81.16, ghSales: 12435.05, ghPct: 16.35, beanSales: 1494.20, beanPct: 1.96, merchSales: 394.60, merchPct: 0.52, totalGross: 76045.30, mktDisc: -5279.55 },
  { branch: "Al Nasser - Ardiya", bevSales: 60911.10, bevPct: 83.78, ghSales: 10283.00, ghPct: 14.14, beanSales: 1077.65, beanPct: 1.48, merchSales: 430.60, merchPct: 0.59, totalGross: 72702.36, mktDisc: -5512.29 },
  { branch: "Qurain", bevSales: 50804.83, bevPct: 83.40, ghSales: 8769.60, ghPct: 14.40, beanSales: 1036.90, beanPct: 1.70, merchSales: 305.20, merchPct: 0.50, totalGross: 60916.53, mktDisc: -3196.96 },
  { branch: "Kaifan", bevSales: 62428.80, bevPct: 83.11, ghSales: 11937.50, ghPct: 15.89, beanSales: 497.30, beanPct: 0.66, merchSales: 254.85, merchPct: 0.34, totalGross: 75118.45, mktDisc: -4652.30 },
  { branch: "Marina Mall", bevSales: 64675.35, bevPct: 86.99, ghSales: 9354.05, ghPct: 12.58, beanSales: 196.95, beanPct: 0.26, merchSales: 122.70, merchPct: 0.17, totalGross: 74349.05, mktDisc: -6425.55 },
  { branch: "The Lane", bevSales: 46244.03, bevPct: 83.12, ghSales: 8501.10, ghPct: 15.28, beanSales: 668.40, beanPct: 1.20, merchSales: 218.80, merchPct: 0.39, totalGross: 55632.33, mktDisc: -4112.07 },
  { branch: "Salmiya", bevSales: 40739.73, bevPct: 83.61, ghSales: 7285.10, ghPct: 14.95, beanSales: 545.65, beanPct: 1.12, merchSales: 154.15, merchPct: 0.32, totalGross: 48724.63, mktDisc: -4587.66 },
  { branch: "360 Mall", bevSales: 30392.91, bevPct: 81.10, ghSales: 6648.40, ghPct: 17.74, beanSales: 184.70, beanPct: 0.49, merchSales: 251.80, merchPct: 0.67, totalGross: 37477.81, mktDisc: -2482.12 },
  { branch: "Daralshifa", bevSales: 26746.15, bevPct: 73.37, ghSales: 9194.00, ghPct: 25.22, beanSales: 194.40, beanPct: 0.53, merchSales: 316.80, merchPct: 0.87, totalGross: 36451.35, mktDisc: -1842.99 },
  { branch: "Qortuba", bevSales: 30822.56, bevPct: 79.82, ghSales: 6543.35, ghPct: 16.95, beanSales: 951.00, beanPct: 2.46, merchSales: 296.50, merchPct: 0.77, totalGross: 38613.41, mktDisc: -3555.45 },
  { branch: "Crystal", bevSales: 26717.80, bevPct: 86.92, ghSales: 3625.65, ghPct: 11.80, beanSales: 241.15, beanPct: 0.78, merchSales: 153.50, merchPct: 0.50, totalGross: 30738.10, mktDisc: -7354.00 },
  { branch: "Khiran Mall", bevSales: 22714.68, bevPct: 84.46, ghSales: 3764.35, ghPct: 14.00, beanSales: 217.45, beanPct: 0.81, merchSales: 196.40, merchPct: 0.73, totalGross: 26892.88, mktDisc: -2653.98 },
  { branch: "Warehouse Mall", bevSales: 18411.95, bevPct: 81.67, ghSales: 3573.00, ghPct: 15.85, beanSales: 311.10, beanPct: 1.38, merchSales: 247.15, merchPct: 1.10, totalGross: 22543.20, mktDisc: -1892.69 },
  { branch: "Alkout", bevSales: 11788.14, bevPct: 91.65, ghSales: 750.05, ghPct: 5.83, beanSales: 259.65, beanPct: 2.02, merchSales: 63.65, merchPct: 0.49, totalGross: 12861.49, mktDisc: -1069.99 },
  { branch: "SabahHospital", bevSales: 13121.07, bevPct: 93.57, ghSales: 684.10, ghPct: 4.88, beanSales: 148.30, beanPct: 1.06, merchSales: 69.65, merchPct: 0.50, totalGross: 14023.12, mktDisc: -1100.44 },
];

// ─── HELPERS ──────────────────────────────────────────────────────────────────
const fmt = (v, decimals = 1) => {
  if (v === null || v === undefined) return "–";
  const abs = Math.abs(v);
  if (abs >= 1000000) return `${(v / 1000000).toFixed(1)}M`;
  if (abs >= 1000) return `${(v / 1000).toFixed(1)}K`;
  return v.toFixed(decimals);
};
const fmtKD = (v) => {
  if (v === null || v === undefined) return "–";
  return `KD ${fmt(v)}`;
};
const fmtPct = (v) => {
  if (v === null || v === undefined || !isFinite(v)) return "–";
  return `${(v).toFixed(1)}%`;
};
const color = (v) => v >= 0 ? "#22c55e" : "#ef4444";
const GOLD = "#C9933A";
const DARK = "#0F1117";
const CARD = "#161B24";
const BORDER = "#1E2733";
const TEXT = "#E8E8E8";
const MUTED = "#6B7280";

// ─── COMPONENTS ──────────────────────────────────────────────────────────────
const KPICard = ({ label, value, sub, trend }) => (
  <div style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: 12, padding: "18px 22px", flex: 1, minWidth: 140 }}>
    <div style={{ fontSize: 11, color: MUTED, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 6 }}>{label}</div>
    <div style={{ fontSize: 22, fontWeight: 700, color: trend !== undefined ? color(trend ?? value) : TEXT, letterSpacing: "-0.03em" }}>{value}</div>
    {sub && <div style={{ fontSize: 12, color: MUTED, marginTop: 4 }}>{sub}</div>}
  </div>
);

const SectionHeader = ({ title, subtitle }) => (
  <div style={{ marginBottom: 20 }}>
    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
      <div style={{ width: 3, height: 20, background: GOLD, borderRadius: 2 }} />
      <h2 style={{ margin: 0, fontSize: 16, fontWeight: 700, color: TEXT, letterSpacing: "-0.02em" }}>{title}</h2>
    </div>
    {subtitle && <div style={{ fontSize: 12, color: MUTED, marginLeft: 13 }}>{subtitle}</div>}
  </div>
);

const Badge = ({ label, color: c }) => (
  <span style={{ fontSize: 10, padding: "2px 7px", borderRadius: 6, background: c + "22", color: c, fontWeight: 600, letterSpacing: "0.05em" }}>{label}</span>
);

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: "#1A2030", border: `1px solid ${BORDER}`, borderRadius: 8, padding: "10px 14px", fontSize: 12 }}>
      <div style={{ color: TEXT, fontWeight: 600, marginBottom: 6 }}>{label}</div>
      {payload.map((p, i) => (
        <div key={i} style={{ color: p.color, marginBottom: 2 }}>{p.name}: <strong>{typeof p.value === "number" ? fmtKD(p.value) : p.value}</strong></div>
      ))}
    </div>
  );
};

// ─── TABS ──────────────────────────────────────────────────────────────────
const TABS = ["Overview", "MTD P&L", "YTD P&L", "Sales 25 vs 26", "COGS Breakdown", "Rent", "AI Insights"];

export default function App() {
  const [activeTab, setActiveTab] = useState("Overview");
  const [typeFilter, setTypeFilter] = useState("Store");
  const [sortKey, setSortKey] = useState("sales");
  const [aiQuery, setAiQuery] = useState("");
  const [aiResponse, setAiResponse] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [aiHistory, setAiHistory] = useState([]);

  const storesMTD = MTD_DATA.filter(d => d.type === "Store");
  const storesYTD = YTD_DATA.filter(d => d.type === "Store");
  const allMTD = typeFilter === "All" ? MTD_DATA : storesMTD;
  const allYTD = typeFilter === "All" ? YTD_DATA : storesYTD;

  // Summary KPIs
  const totalSalesMTD = storesMTD.reduce((a, d) => a + d.sales, 0);
  const totalSalesYTD = storesYTD.reduce((a, d) => a + d.sales, 0);
  const totalNetMTD = storesMTD.reduce((a, d) => a + d.netProfit, 0);
  const totalNetYTD = storesYTD.reduce((a, d) => a + d.netProfit, 0);
  const totalEbitdaMTD = storesMTD.reduce((a, d) => a + d.ebitda, 0);
  const totalEbitdaYTD = storesYTD.reduce((a, d) => a + d.ebitda, 0);
  const avgCogsYTD = storesYTD.reduce((a, d) => a + (d.sales > 0 ? d.cogsP : 0), 0) / storesYTD.filter(d => d.sales > 0).length;
  const totalRentYTD = storesYTD.reduce((a, d) => a + Math.abs(d.rent), 0);

  // Top stores
  const top5MTD = [...storesMTD].sort((a, b) => b.sales - a.sales).slice(0, 5);
  const bottom5MTD = [...storesMTD.filter(d => d.sales > 0)].sort((a, b) => a.netProfit - b.netProfit).slice(0, 5);

  const sortedMTD = [...allMTD].sort((a, b) => b[sortKey] - a[sortKey]);
  const sortedYTD = [...allYTD].sort((a, b) => b[sortKey] - a[sortKey]);

  // Sales comp monthly totals
  const salesCompMonths = [
    { month: "Jan '26", v26: SALES_COMP.reduce((a, d) => a + d.jan26, 0), v25: SALES_COMP.reduce((a, d) => a + d.jan25, 0) },
    { month: "Feb '26", v26: SALES_COMP.reduce((a, d) => a + d.feb26, 0), v25: SALES_COMP.reduce((a, d) => a + d.feb25, 0) },
    { month: "Mar '26", v26: SALES_COMP.reduce((a, d) => a + d.mar26, 0), v25: SALES_COMP.reduce((a, d) => a + d.mar25, 0) },
  ];

  // AI call
  const askAI = async () => {
    if (!aiQuery.trim()) return;
    setAiLoading(true);
    const question = aiQuery;
    setAiQuery("");
    const newHistory = [...aiHistory, { role: "user", content: question }];
    setAiHistory(newHistory);

    const dataContext = `
You are a financial analyst for CAF (Coffee & Food brand in Kuwait). Here is the actual P&L data available:

MTD Store Data (Jan 2026):
${JSON.stringify(storesMTD.map(d => ({ branch: d.branch, sales: d.sales, cogs: d.cogs, cogsP: d.cogsP, margin: d.margin, marginP: d.marginP, expenses: d.expenses, rent: d.rent, ebitda: d.ebitda, ebitdaP: d.ebitdaP, netProfit: d.netProfit })), null, 1)}

YTD Store Data (Jan-Mar 2026):
${JSON.stringify(storesYTD.map(d => ({ branch: d.branch, sales: d.sales, cogs: d.cogs, cogsP: d.cogsP, ebitda: d.ebitda, ebitdaP: d.ebitdaP, netProfit: d.netProfit, rent: d.rent })), null, 1)}

Sales 2026 vs 2025 (by branch):
${JSON.stringify(SALES_COMP.slice(0, 10), null, 1)}

RENT YTD:
${JSON.stringify(RENT_DATA.map(d => ({ branch: d.branch, total: d.total })), null, 1)}

All figures in KWD (Kuwaiti Dinar). Answer concisely with numbers. Use bullet points. Max 200 words.
    `;

    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: dataContext,
          messages: newHistory,
        }),
      });
      const data = await res.json();
      const answer = data.content?.[0]?.text || "Unable to get response.";
      setAiHistory([...newHistory, { role: "assistant", content: answer }]);
    } catch {
      setAiHistory([...newHistory, { role: "assistant", content: "Error connecting to AI. Please try again." }]);
    }
    setAiLoading(false);
  };

  return (
    <div style={{ background: DARK, minHeight: "100vh", fontFamily: "'IBM Plex Mono', 'Courier New', monospace", color: TEXT, padding: "0 0 60px 0" }}>
      {/* Header */}
      <div style={{ background: "#0A0D12", borderBottom: `1px solid ${BORDER}`, padding: "0 32px" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 60 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 32, height: 32, background: GOLD, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 14, color: "#000" }}>C</div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 14, color: TEXT, letterSpacing: "0.05em" }}>CAF FINANCIALS</div>
              <div style={{ fontSize: 10, color: MUTED }}>Profit & Loss Dashboard · 2026</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 6 }}>
            <Badge label="YTD: Jan–Mar 2026" color={GOLD} />
            <Badge label="Currency: KWD" color="#60a5fa" />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ background: "#0A0D12", borderBottom: `1px solid ${BORDER}`, padding: "0 32px", overflowX: "auto" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", display: "flex", gap: 0 }}>
          {TABS.map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              style={{ background: "none", border: "none", cursor: "pointer", padding: "14px 18px", fontSize: 12, fontWeight: 600, fontFamily: "inherit", color: activeTab === tab ? GOLD : MUTED, borderBottom: activeTab === tab ? `2px solid ${GOLD}` : "2px solid transparent", transition: "all 0.15s", whiteSpace: "nowrap" }}>
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "28px 32px" }}>

        {/* ── OVERVIEW TAB ── */}
        {activeTab === "Overview" && (
          <div>
            <SectionHeader title="Executive Summary" subtitle="MTD = January 2026 | YTD = January – March 2026 (Stores Only)" />

            {/* KPI Row */}
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 28 }}>
              <KPICard label="MTD Total Sales" value={fmtKD(totalSalesMTD)} sub="January 2026" />
              <KPICard label="YTD Total Sales" value={fmtKD(totalSalesYTD)} sub="Jan–Mar 2026" />
              <KPICard label="MTD Net Profit" value={fmtKD(totalNetMTD)} sub="Stores only" trend={totalNetMTD} />
              <KPICard label="YTD Net Profit" value={fmtKD(totalNetYTD)} sub="Stores only" trend={totalNetYTD} />
              <KPICard label="MTD EBITDA" value={fmtKD(totalEbitdaMTD)} sub={fmtPct(totalEbitdaMTD / totalSalesMTD * 100) + " margin"} trend={totalEbitdaMTD} />
              <KPICard label="YTD EBITDA" value={fmtKD(totalEbitdaYTD)} sub={fmtPct(totalEbitdaYTD / totalSalesYTD * 100) + " margin"} trend={totalEbitdaYTD} />
              <KPICard label="Avg COGS %" value={fmtPct(avgCogsYTD)} sub="YTD avg across stores" />
              <KPICard label="Total Rent YTD" value={fmtKD(totalRentYTD)} sub="All locations" />
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 28 }}>
              {/* Top 5 by Sales MTD */}
              <div style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: 12, padding: 20 }}>
                <SectionHeader title="Top 5 Stores by MTD Sales" />
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={top5MTD} layout="vertical" margin={{ left: 10, right: 30 }}>
                    <XAxis type="number" tick={{ fill: MUTED, fontSize: 10 }} tickFormatter={(v) => `${(v/1000).toFixed(0)}K`} />
                    <YAxis type="category" dataKey="branch" tick={{ fill: TEXT, fontSize: 10 }} width={100} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="sales" name="Sales" fill={GOLD} radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Bottom 5 by Net Profit MTD */}
              <div style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: 12, padding: 20 }}>
                <SectionHeader title="Lowest Net Profit (MTD)" subtitle="Loss-making or underperforming stores" />
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={bottom5MTD} layout="vertical" margin={{ left: 10, right: 30 }}>
                    <XAxis type="number" tick={{ fill: MUTED, fontSize: 10 }} tickFormatter={(v) => `${(v/1000).toFixed(1)}K`} />
                    <YAxis type="category" dataKey="branch" tick={{ fill: TEXT, fontSize: 10 }} width={110} />
                    <Tooltip content={<CustomTooltip />} />
                    <ReferenceLine x={0} stroke={MUTED} strokeDasharray="3 3" />
                    <Bar dataKey="netProfit" name="Net Profit" radius={[0, 4, 4, 0]}>
                      {bottom5MTD.map((d, i) => <Cell key={i} fill={d.netProfit >= 0 ? "#22c55e" : "#ef4444"} />)}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Sales comp chart */}
            <div style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: 12, padding: 20, marginBottom: 28 }}>
              <SectionHeader title="Monthly Sales: 2026 vs 2025" subtitle="Total across all stores" />
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={salesCompMonths} margin={{ top: 0, right: 20, bottom: 0, left: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke={BORDER} />
                  <XAxis dataKey="month" tick={{ fill: MUTED, fontSize: 11 }} />
                  <YAxis tickFormatter={(v) => `${(v/1000).toFixed(0)}K`} tick={{ fill: MUTED, fontSize: 10 }} />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Bar dataKey="v26" name="2026" fill={GOLD} radius={[4, 4, 0, 0]} />
                  <Bar dataKey="v25" name="2025" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Profitability scatter-style */}
            <div style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: 12, padding: 20 }}>
              <SectionHeader title="Store Profitability Matrix (YTD)" subtitle="EBITDA % vs Sales Volume" />
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {storesYTD.sort((a, b) => b.sales - a.sales).map(d => (
                  <div key={d.branch} style={{ background: "#0F1117", border: `1px solid ${BORDER}`, borderRadius: 8, padding: "10px 14px", minWidth: 140, flexShrink: 0 }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: TEXT, marginBottom: 4 }}>{d.branch}</div>
                    <div style={{ fontSize: 12, color: GOLD }}>{fmtKD(d.sales)}</div>
                    <div style={{ fontSize: 11, color: color(d.ebitdaP) }}>EBITDA: {fmtPct(d.ebitdaP)}</div>
                    <div style={{ fontSize: 11, color: color(d.netProfit) }}>Net: {fmtKD(d.netProfit)}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── MTD P&L TAB ── */}
        {activeTab === "MTD P&L" && (
          <div>
            <SectionHeader title="P&L Statement – MTD (January 2026)" subtitle="Month-to-date per store" />
            <div style={{ display: "flex", gap: 8, marginBottom: 16, alignItems: "center", flexWrap: "wrap" }}>
              <span style={{ fontSize: 11, color: MUTED }}>Filter:</span>
              {["Store", "All"].map(t => (
                <button key={t} onClick={() => setTypeFilter(t)}
                  style={{ background: typeFilter === t ? GOLD : "transparent", color: typeFilter === t ? "#000" : MUTED, border: `1px solid ${typeFilter === t ? GOLD : BORDER}`, borderRadius: 6, padding: "4px 12px", fontSize: 11, cursor: "pointer", fontFamily: "inherit" }}>
                  {t}
                </button>
              ))}
              <span style={{ fontSize: 11, color: MUTED, marginLeft: 12 }}>Sort:</span>
              {[["sales", "Sales"], ["netProfit", "Net Profit"], ["ebitda", "EBITDA"]].map(([k, l]) => (
                <button key={k} onClick={() => setSortKey(k)}
                  style={{ background: sortKey === k ? "#3b82f6" : "transparent", color: sortKey === k ? "#fff" : MUTED, border: `1px solid ${sortKey === k ? "#3b82f6" : BORDER}`, borderRadius: 6, padding: "4px 12px", fontSize: 11, cursor: "pointer", fontFamily: "inherit" }}>
                  {l}
                </button>
              ))}
            </div>
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 11 }}>
                <thead>
                  <tr style={{ background: "#0A0D12" }}>
                    {["#", "Branch", "Sales", "COGS", "COGS %", "Gross Margin", "GM %", "Expenses", "Rent", "Rent %", "EBITDA", "EBITDA %", "Deprec.", "Net Profit"].map(h => (
                      <th key={h} style={{ padding: "10px 10px", textAlign: h === "#" || h === "Branch" ? "left" : "right", color: MUTED, fontWeight: 600, borderBottom: `1px solid ${BORDER}`, whiteSpace: "nowrap" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {sortedMTD.map((d, i) => (
                    <tr key={d.branch} style={{ borderBottom: `1px solid ${BORDER}`, background: i % 2 === 0 ? "transparent" : "#0F1117" }}>
                      <td style={{ padding: "9px 10px", color: MUTED }}>{i + 1}</td>
                      <td style={{ padding: "9px 10px", fontWeight: 600, color: TEXT, whiteSpace: "nowrap" }}>
                        {d.branch}
                        {d.type === "Support" && <span style={{ marginLeft: 6, fontSize: 9, color: "#f59e0b", background: "#f59e0b22", padding: "1px 5px", borderRadius: 4 }}>HO</span>}
                      </td>
                      <td style={{ padding: "9px 10px", textAlign: "right", color: GOLD }}>{fmtKD(d.sales)}</td>
                      <td style={{ padding: "9px 10px", textAlign: "right", color: "#ef4444" }}>{fmtKD(d.cogs)}</td>
                      <td style={{ padding: "9px 10px", textAlign: "right", color: d.cogsP > 30 ? "#ef4444" : MUTED }}>{fmtPct(d.cogsP)}</td>
                      <td style={{ padding: "9px 10px", textAlign: "right", color: TEXT }}>{fmtKD(d.margin)}</td>
                      <td style={{ padding: "9px 10px", textAlign: "right", color: MUTED }}>{fmtPct(d.marginP)}</td>
                      <td style={{ padding: "9px 10px", textAlign: "right", color: "#ef4444" }}>{fmtKD(d.expenses)}</td>
                      <td style={{ padding: "9px 10px", textAlign: "right", color: "#ef4444" }}>{fmtKD(d.rent)}</td>
                      <td style={{ padding: "9px 10px", textAlign: "right", color: d.sales > 0 ? (Math.abs(d.rent) / d.sales * 100 > 25 ? "#ef4444" : MUTED) : MUTED }}>{d.sales > 0 ? fmtPct(Math.abs(d.rent) / d.sales * 100) : "–"}</td>
                      <td style={{ padding: "9px 10px", textAlign: "right", color: color(d.ebitda), fontWeight: 600 }}>{fmtKD(d.ebitda)}</td>
                      <td style={{ padding: "9px 10px", textAlign: "right", color: color(d.ebitdaP) }}>{d.sales > 0 ? fmtPct(d.ebitdaP) : "–"}</td>
                      <td style={{ padding: "9px 10px", textAlign: "right", color: "#ef4444" }}>{fmtKD(d.depreciation)}</td>
                      <td style={{ padding: "9px 10px", textAlign: "right", color: color(d.netProfit), fontWeight: 700 }}>{fmtKD(d.netProfit)}</td>
                    </tr>
                  ))}
                  <tr style={{ background: "#0A0D12", borderTop: `2px solid ${GOLD}` }}>
                    <td colSpan={2} style={{ padding: "10px 10px", fontWeight: 700, color: GOLD }}>TOTAL</td>
                    <td style={{ padding: "10px 10px", textAlign: "right", color: GOLD, fontWeight: 700 }}>{fmtKD(sortedMTD.reduce((a, d) => a + d.sales, 0))}</td>
                    <td style={{ padding: "10px 10px", textAlign: "right", color: "#ef4444", fontWeight: 700 }}>{fmtKD(sortedMTD.reduce((a, d) => a + d.cogs, 0))}</td>
                    <td style={{ padding: "10px 10px", textAlign: "right", color: MUTED }}>–</td>
                    <td style={{ padding: "10px 10px", textAlign: "right", color: TEXT, fontWeight: 700 }}>{fmtKD(sortedMTD.reduce((a, d) => a + d.margin, 0))}</td>
                    <td colSpan={4} style={{ padding: "10px 10px", textAlign: "right", color: MUTED }}>–</td>
                    <td style={{ padding: "10px 10px", textAlign: "right", color: color(sortedMTD.reduce((a, d) => a + d.ebitda, 0)), fontWeight: 700 }}>{fmtKD(sortedMTD.reduce((a, d) => a + d.ebitda, 0))}</td>
                    <td style={{ padding: "10px 10px", textAlign: "right", color: MUTED }}>–</td>
                    <td style={{ padding: "10px 10px", textAlign: "right", color: "#ef4444", fontWeight: 700 }}>{fmtKD(sortedMTD.reduce((a, d) => a + d.depreciation, 0))}</td>
                    <td style={{ padding: "10px 10px", textAlign: "right", color: color(sortedMTD.reduce((a, d) => a + d.netProfit, 0)), fontWeight: 700 }}>{fmtKD(sortedMTD.reduce((a, d) => a + d.netProfit, 0))}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ── YTD P&L TAB ── */}
        {activeTab === "YTD P&L" && (
          <div>
            <SectionHeader title="P&L Statement – YTD (Jan – Mar 2026)" subtitle="Year-to-date per store" />
            <div style={{ display: "flex", gap: 8, marginBottom: 16, alignItems: "center", flexWrap: "wrap" }}>
              <span style={{ fontSize: 11, color: MUTED }}>Filter:</span>
              {["Store", "All"].map(t => (
                <button key={t} onClick={() => setTypeFilter(t)}
                  style={{ background: typeFilter === t ? GOLD : "transparent", color: typeFilter === t ? "#000" : MUTED, border: `1px solid ${typeFilter === t ? GOLD : BORDER}`, borderRadius: 6, padding: "4px 12px", fontSize: 11, cursor: "pointer", fontFamily: "inherit" }}>
                  {t}
                </button>
              ))}
              <span style={{ fontSize: 11, color: MUTED, marginLeft: 12 }}>Sort:</span>
              {[["sales", "Sales"], ["netProfit", "Net Profit"], ["ebitda", "EBITDA"]].map(([k, l]) => (
                <button key={k} onClick={() => setSortKey(k)}
                  style={{ background: sortKey === k ? "#3b82f6" : "transparent", color: sortKey === k ? "#fff" : MUTED, border: `1px solid ${sortKey === k ? "#3b82f6" : BORDER}`, borderRadius: 6, padding: "4px 12px", fontSize: 11, cursor: "pointer", fontFamily: "inherit" }}>
                  {l}
                </button>
              ))}
            </div>
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 11 }}>
                <thead>
                  <tr style={{ background: "#0A0D12" }}>
                    {["#", "Branch", "Sales", "COGS", "COGS %", "Gross Margin", "GM %", "Expenses", "Rent", "Rent %", "EBITDA", "EBITDA %", "Deprec.", "Net Profit"].map(h => (
                      <th key={h} style={{ padding: "10px 10px", textAlign: h === "#" || h === "Branch" ? "left" : "right", color: MUTED, fontWeight: 600, borderBottom: `1px solid ${BORDER}`, whiteSpace: "nowrap" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {sortedYTD.map((d, i) => (
                    <tr key={d.branch} style={{ borderBottom: `1px solid ${BORDER}`, background: i % 2 === 0 ? "transparent" : "#0F1117" }}>
                      <td style={{ padding: "9px 10px", color: MUTED }}>{i + 1}</td>
                      <td style={{ padding: "9px 10px", fontWeight: 600, color: TEXT, whiteSpace: "nowrap" }}>
                        {d.branch}
                        {d.type === "Support" && <span style={{ marginLeft: 6, fontSize: 9, color: "#f59e0b", background: "#f59e0b22", padding: "1px 5px", borderRadius: 4 }}>HO</span>}
                      </td>
                      <td style={{ padding: "9px 10px", textAlign: "right", color: GOLD }}>{fmtKD(d.sales)}</td>
                      <td style={{ padding: "9px 10px", textAlign: "right", color: "#ef4444" }}>{fmtKD(d.cogs)}</td>
                      <td style={{ padding: "9px 10px", textAlign: "right", color: d.cogsP > 30 ? "#ef4444" : MUTED }}>{fmtPct(d.cogsP)}</td>
                      <td style={{ padding: "9px 10px", textAlign: "right", color: TEXT }}>{fmtKD(d.margin)}</td>
                      <td style={{ padding: "9px 10px", textAlign: "right", color: MUTED }}>{fmtPct(d.marginP)}</td>
                      <td style={{ padding: "9px 10px", textAlign: "right", color: "#ef4444" }}>{fmtKD(d.expenses)}</td>
                      <td style={{ padding: "9px 10px", textAlign: "right", color: "#ef4444" }}>{fmtKD(d.rent)}</td>
                      <td style={{ padding: "9px 10px", textAlign: "right", color: d.sales > 0 ? (Math.abs(d.rent) / d.sales * 100 > 25 ? "#ef4444" : MUTED) : MUTED }}>{d.sales > 0 ? fmtPct(Math.abs(d.rent) / d.sales * 100) : "–"}</td>
                      <td style={{ padding: "9px 10px", textAlign: "right", color: color(d.ebitda), fontWeight: 600 }}>{fmtKD(d.ebitda)}</td>
                      <td style={{ padding: "9px 10px", textAlign: "right", color: color(d.ebitdaP) }}>{d.sales > 0 ? fmtPct(d.ebitdaP) : "–"}</td>
                      <td style={{ padding: "9px 10px", textAlign: "right", color: "#ef4444" }}>{fmtKD(d.depreciation)}</td>
                      <td style={{ padding: "9px 10px", textAlign: "right", color: color(d.netProfit), fontWeight: 700 }}>{fmtKD(d.netProfit)}</td>
                    </tr>
                  ))}
                  <tr style={{ background: "#0A0D12", borderTop: `2px solid ${GOLD}` }}>
                    <td colSpan={2} style={{ padding: "10px 10px", fontWeight: 700, color: GOLD }}>TOTAL</td>
                    <td style={{ padding: "10px 10px", textAlign: "right", color: GOLD, fontWeight: 700 }}>{fmtKD(sortedYTD.reduce((a, d) => a + d.sales, 0))}</td>
                    <td style={{ padding: "10px 10px", textAlign: "right", color: "#ef4444", fontWeight: 700 }}>{fmtKD(sortedYTD.reduce((a, d) => a + d.cogs, 0))}</td>
                    <td style={{ padding: "10px 10px", textAlign: "right", color: MUTED }}>–</td>
                    <td style={{ padding: "10px 10px", textAlign: "right", color: TEXT, fontWeight: 700 }}>{fmtKD(sortedYTD.reduce((a, d) => a + d.margin, 0))}</td>
                    <td colSpan={4} style={{ padding: "10px 10px", textAlign: "right", color: MUTED }}>–</td>
                    <td style={{ padding: "10px 10px", textAlign: "right", color: color(sortedYTD.reduce((a, d) => a + d.ebitda, 0)), fontWeight: 700 }}>{fmtKD(sortedYTD.reduce((a, d) => a + d.ebitda, 0))}</td>
                    <td style={{ padding: "10px 10px", textAlign: "right", color: MUTED }}>–</td>
                    <td style={{ padding: "10px 10px", textAlign: "right", color: "#ef4444", fontWeight: 700 }}>{fmtKD(sortedYTD.reduce((a, d) => a + d.depreciation, 0))}</td>
                    <td style={{ padding: "10px 10px", textAlign: "right", color: color(sortedYTD.reduce((a, d) => a + d.netProfit, 0)), fontWeight: 700 }}>{fmtKD(sortedYTD.reduce((a, d) => a + d.netProfit, 0))}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ── SALES 25 vs 26 ── */}
        {activeTab === "Sales 25 vs 26" && (
          <div>
            <SectionHeader title="Sales Comparison: 2026 vs 2025" subtitle="Monthly sales per branch" />
            <div style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: 12, padding: 20, marginBottom: 24 }}>
              <SectionHeader title="Monthly Totals" />
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={salesCompMonths}>
                  <CartesianGrid strokeDasharray="3 3" stroke={BORDER} />
                  <XAxis dataKey="month" tick={{ fill: MUTED, fontSize: 11 }} />
                  <YAxis tickFormatter={(v) => `${(v/1000).toFixed(0)}K`} tick={{ fill: MUTED, fontSize: 10 }} />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Bar dataKey="v26" name="2026" fill={GOLD} radius={[4, 4, 0, 0]} />
                  <Bar dataKey="v25" name="2025" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 11 }}>
                <thead>
                  <tr style={{ background: "#0A0D12" }}>
                    <th style={{ padding: "10px 10px", textAlign: "left", color: MUTED, borderBottom: `1px solid ${BORDER}` }}>#</th>
                    <th style={{ padding: "10px 10px", textAlign: "left", color: MUTED, borderBottom: `1px solid ${BORDER}` }}>Branch</th>
                    <th style={{ padding: "10px 10px", textAlign: "right", color: GOLD, borderBottom: `1px solid ${BORDER}` }}>Jan '26</th>
                    <th style={{ padding: "10px 10px", textAlign: "right", color: "#3b82f6", borderBottom: `1px solid ${BORDER}` }}>Jan '25</th>
                    <th style={{ padding: "10px 10px", textAlign: "right", color: MUTED, borderBottom: `1px solid ${BORDER}` }}>Δ%</th>
                    <th style={{ padding: "10px 10px", textAlign: "right", color: GOLD, borderBottom: `1px solid ${BORDER}` }}>Feb '26</th>
                    <th style={{ padding: "10px 10px", textAlign: "right", color: "#3b82f6", borderBottom: `1px solid ${BORDER}` }}>Feb '25</th>
                    <th style={{ padding: "10px 10px", textAlign: "right", color: MUTED, borderBottom: `1px solid ${BORDER}` }}>Δ%</th>
                    <th style={{ padding: "10px 10px", textAlign: "right", color: GOLD, borderBottom: `1px solid ${BORDER}` }}>Mar '26</th>
                    <th style={{ padding: "10px 10px", textAlign: "right", color: "#3b82f6", borderBottom: `1px solid ${BORDER}` }}>Mar '25</th>
                    <th style={{ padding: "10px 10px", textAlign: "right", color: MUTED, borderBottom: `1px solid ${BORDER}` }}>Δ%</th>
                  </tr>
                </thead>
                <tbody>
                  {SALES_COMP.sort((a, b) => b.jan26 - a.jan26).map((d, i) => {
                    const janD = d.jan25 > 0 ? ((d.jan26 - d.jan25) / d.jan25 * 100) : null;
                    const febD = d.feb25 > 0 ? ((d.feb26 - d.feb25) / d.feb25 * 100) : null;
                    const marD = d.mar25 > 0 ? ((d.mar26 - d.mar25) / d.mar25 * 100) : null;
                    return (
                      <tr key={d.branch} style={{ borderBottom: `1px solid ${BORDER}`, background: i % 2 === 0 ? "transparent" : "#0F1117" }}>
                        <td style={{ padding: "8px 10px", color: MUTED }}>{i + 1}</td>
                        <td style={{ padding: "8px 10px", fontWeight: 600, color: TEXT }}>{d.branch}</td>
                        <td style={{ padding: "8px 10px", textAlign: "right", color: GOLD }}>{fmtKD(d.jan26)}</td>
                        <td style={{ padding: "8px 10px", textAlign: "right", color: "#3b82f6" }}>{fmtKD(d.jan25)}</td>
                        <td style={{ padding: "8px 10px", textAlign: "right", color: janD !== null ? color(janD) : MUTED }}>{janD !== null ? `${janD >= 0 ? "+" : ""}${janD.toFixed(1)}%` : "–"}</td>
                        <td style={{ padding: "8px 10px", textAlign: "right", color: GOLD }}>{fmtKD(d.feb26)}</td>
                        <td style={{ padding: "8px 10px", textAlign: "right", color: "#3b82f6" }}>{fmtKD(d.feb25)}</td>
                        <td style={{ padding: "8px 10px", textAlign: "right", color: febD !== null ? color(febD) : MUTED }}>{febD !== null ? `${febD >= 0 ? "+" : ""}${febD.toFixed(1)}%` : "–"}</td>
                        <td style={{ padding: "8px 10px", textAlign: "right", color: GOLD }}>{fmtKD(d.mar26)}</td>
                        <td style={{ padding: "8px 10px", textAlign: "right", color: "#3b82f6" }}>{fmtKD(d.mar25)}</td>
                        <td style={{ padding: "8px 10px", textAlign: "right", color: marD !== null ? color(marD) : MUTED }}>{marD !== null ? `${marD >= 0 ? "+" : ""}${marD.toFixed(1)}%` : "–"}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ── COGS BREAKDOWN TAB ── */}
        {activeTab === "COGS Breakdown" && (
          <div>
            <SectionHeader title="COGS Breakdown – YTD" subtitle="Sales mix by category per store" />
            <div style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: 12, padding: 20, marginBottom: 24 }}>
              <SectionHeader title="Beverage vs GH Food Mix (YTD)" />
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={COGS_YTD.sort((a, b) => b.totalGross - a.totalGross)} margin={{ left: 20, right: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke={BORDER} />
                  <XAxis dataKey="branch" tick={{ fill: MUTED, fontSize: 9 }} angle={-30} textAnchor="end" height={50} />
                  <YAxis tickFormatter={(v) => `${(v/1000).toFixed(0)}K`} tick={{ fill: MUTED, fontSize: 10 }} />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Bar dataKey="bevSales" name="Beverages" fill={GOLD} stackId="a" />
                  <Bar dataKey="ghSales" name="GH Food" fill="#3b82f6" stackId="a" />
                  <Bar dataKey="beanSales" name="Beans" fill="#22c55e" stackId="a" />
                  <Bar dataKey="merchSales" name="Merch" fill="#8b5cf6" stackId="a" />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 11 }}>
                <thead>
                  <tr style={{ background: "#0A0D12" }}>
                    {["#", "Branch", "Bev. Sales", "Bev %", "GH Sales", "GH %", "Beans", "Beans %", "Merch.", "Merch %", "Gross Sales", "Mkt Disc.", "Disc %"].map(h => (
                      <th key={h} style={{ padding: "10px 8px", textAlign: h === "#" || h === "Branch" ? "left" : "right", color: MUTED, fontWeight: 600, borderBottom: `1px solid ${BORDER}`, whiteSpace: "nowrap" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {COGS_YTD.sort((a, b) => b.totalGross - a.totalGross).map((d, i) => (
                    <tr key={d.branch} style={{ borderBottom: `1px solid ${BORDER}`, background: i % 2 === 0 ? "transparent" : "#0F1117" }}>
                      <td style={{ padding: "8px 8px", color: MUTED }}>{i + 1}</td>
                      <td style={{ padding: "8px 8px", fontWeight: 600, color: TEXT }}>{d.branch}</td>
                      <td style={{ padding: "8px 8px", textAlign: "right", color: GOLD }}>{fmtKD(d.bevSales)}</td>
                      <td style={{ padding: "8px 8px", textAlign: "right", color: MUTED }}>{fmtPct(d.bevPct)}</td>
                      <td style={{ padding: "8px 8px", textAlign: "right", color: "#3b82f6" }}>{fmtKD(d.ghSales)}</td>
                      <td style={{ padding: "8px 8px", textAlign: "right", color: MUTED }}>{fmtPct(d.ghPct)}</td>
                      <td style={{ padding: "8px 8px", textAlign: "right", color: "#22c55e" }}>{fmtKD(d.beanSales)}</td>
                      <td style={{ padding: "8px 8px", textAlign: "right", color: MUTED }}>{fmtPct(d.beanPct)}</td>
                      <td style={{ padding: "8px 8px", textAlign: "right", color: "#8b5cf6" }}>{fmtKD(d.merchSales)}</td>
                      <td style={{ padding: "8px 8px", textAlign: "right", color: MUTED }}>{fmtPct(d.merchPct)}</td>
                      <td style={{ padding: "8px 8px", textAlign: "right", color: TEXT, fontWeight: 700 }}>{fmtKD(d.totalGross)}</td>
                      <td style={{ padding: "8px 8px", textAlign: "right", color: "#ef4444" }}>{fmtKD(d.mktDisc)}</td>
                      <td style={{ padding: "8px 8px", textAlign: "right", color: MUTED }}>{fmtPct(Math.abs(d.mktDisc) / d.totalGross * 100)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ── RENT TAB ── */}
        {activeTab === "Rent" && (
          <div>
            <SectionHeader title="Rent Breakdown" subtitle="Monthly rent per location (KWD)" />
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 24 }}>
              <KPICard label="Total YTD Rent" value={fmtKD(RENT_DATA.reduce((a, d) => a + d.total, 0))} sub="All locations" />
              <KPICard label="Highest Monthly Rent" value={fmtKD(Math.max(...RENT_DATA.map(d => d.jan)))} sub="Sulaibiya Warehouse" />
              <KPICard label="Active Locations" value={RENT_DATA.filter(d => d.total > 0).length} sub="With rent obligations" />
            </div>
            <div style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: 12, padding: 20, marginBottom: 24 }}>
              <SectionHeader title="YTD Rent by Location" />
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={RENT_DATA.sort((a, b) => b.total - a.total)} layout="vertical" margin={{ left: 20, right: 40 }}>
                  <XAxis type="number" tickFormatter={(v) => `${(v/1000).toFixed(0)}K`} tick={{ fill: MUTED, fontSize: 10 }} />
                  <YAxis type="category" dataKey="branch" tick={{ fill: TEXT, fontSize: 10 }} width={140} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="total" name="YTD Rent" fill="#ef4444" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 11 }}>
                <thead>
                  <tr style={{ background: "#0A0D12" }}>
                    {["#", "Branch", "January", "February", "March", "YTD Total"].map(h => (
                      <th key={h} style={{ padding: "10px 12px", textAlign: h === "#" || h === "Branch" ? "left" : "right", color: MUTED, fontWeight: 600, borderBottom: `1px solid ${BORDER}` }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {RENT_DATA.sort((a, b) => b.total - a.total).map((d, i) => (
                    <tr key={d.branch} style={{ borderBottom: `1px solid ${BORDER}`, background: i % 2 === 0 ? "transparent" : "#0F1117" }}>
                      <td style={{ padding: "9px 12px", color: MUTED }}>{i + 1}</td>
                      <td style={{ padding: "9px 12px", fontWeight: 600, color: TEXT }}>{d.branch}</td>
                      <td style={{ padding: "9px 12px", textAlign: "right", color: "#ef4444" }}>{d.jan > 0 ? fmtKD(d.jan) : "–"}</td>
                      <td style={{ padding: "9px 12px", textAlign: "right", color: "#ef4444" }}>{d.feb > 0 ? fmtKD(d.feb) : "–"}</td>
                      <td style={{ padding: "9px 12px", textAlign: "right", color: "#ef4444" }}>{d.mar > 0 ? fmtKD(d.mar) : "–"}</td>
                      <td style={{ padding: "9px 12px", textAlign: "right", color: "#ef4444", fontWeight: 700 }}>{fmtKD(d.total)}</td>
                    </tr>
                  ))}
                  <tr style={{ background: "#0A0D12", borderTop: `2px solid ${GOLD}` }}>
                    <td colSpan={2} style={{ padding: "10px 12px", fontWeight: 700, color: GOLD }}>TOTAL</td>
                    <td style={{ padding: "10px 12px", textAlign: "right", color: "#ef4444", fontWeight: 700 }}>{fmtKD(RENT_DATA.reduce((a, d) => a + d.jan, 0))}</td>
                    <td style={{ padding: "10px 12px", textAlign: "right", color: "#ef4444", fontWeight: 700 }}>{fmtKD(RENT_DATA.reduce((a, d) => a + d.feb, 0))}</td>
                    <td style={{ padding: "10px 12px", textAlign: "right", color: "#ef4444", fontWeight: 700 }}>{fmtKD(RENT_DATA.reduce((a, d) => a + d.mar, 0))}</td>
                    <td style={{ padding: "10px 12px", textAlign: "right", color: "#ef4444", fontWeight: 700 }}>{fmtKD(RENT_DATA.reduce((a, d) => a + d.total, 0))}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ── AI INSIGHTS TAB ── */}
        {activeTab === "AI Insights" && (
          <div>
            <SectionHeader title="AI Business Insights Agent" subtitle="Ask questions about CAF financials — powered by Claude" />
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 20 }}>
              {["Which store had the highest EBITDA margin YTD?", "Which stores are loss-making?", "Compare Kaifan vs Marina Mall performance", "What is the rent burden for Sulaibiya?", "Which stores grew vs 2025?"].map(q => (
                <button key={q} onClick={() => setAiQuery(q)}
                  style={{ background: "#161B24", border: `1px solid ${BORDER}`, borderRadius: 8, padding: "8px 14px", fontSize: 11, color: MUTED, cursor: "pointer", fontFamily: "inherit", transition: "all 0.15s" }}
                  onMouseEnter={e => { e.target.style.borderColor = GOLD; e.target.style.color = GOLD; }}
                  onMouseLeave={e => { e.target.style.borderColor = BORDER; e.target.style.color = MUTED; }}>
                  {q}
                </button>
              ))}
            </div>

            {/* Chat history */}
            <div style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: 12, padding: 20, marginBottom: 16, minHeight: 200, maxHeight: 420, overflowY: "auto" }}>
              {aiHistory.length === 0 && (
                <div style={{ color: MUTED, fontSize: 12, textAlign: "center", paddingTop: 60 }}>
                  Ask a question about CAF's financial data above...
                </div>
              )}
              {aiHistory.map((m, i) => (
                <div key={i} style={{ marginBottom: 16, display: "flex", flexDirection: "column", alignItems: m.role === "user" ? "flex-end" : "flex-start" }}>
                  <div style={{ fontSize: 10, color: MUTED, marginBottom: 4, paddingLeft: m.role === "assistant" ? 8 : 0, paddingRight: m.role === "user" ? 8 : 0 }}>
                    {m.role === "user" ? "You" : "CAF AI Analyst"}
                  </div>
                  <div style={{ background: m.role === "user" ? GOLD + "22" : "#0A0D12", border: `1px solid ${m.role === "user" ? GOLD + "44" : BORDER}`, borderRadius: 10, padding: "10px 14px", maxWidth: "85%", fontSize: 12, lineHeight: 1.7, whiteSpace: "pre-wrap", color: m.role === "user" ? GOLD : TEXT }}>
                    {m.content}
                  </div>
                </div>
              ))}
              {aiLoading && (
                <div style={{ display: "flex", alignItems: "center", gap: 8, color: MUTED, fontSize: 12 }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: GOLD, animation: "pulse 1s infinite" }} />
                  Analyzing CAF data...
                </div>
              )}
            </div>

            <div style={{ display: "flex", gap: 10 }}>
              <input
                value={aiQuery}
                onChange={e => setAiQuery(e.target.value)}
                onKeyDown={e => e.key === "Enter" && !aiLoading && askAI()}
                placeholder="Ask about store performance, COGS, rent burden, profitability..."
                style={{ flex: 1, background: CARD, border: `1px solid ${BORDER}`, borderRadius: 8, padding: "12px 16px", fontSize: 12, color: TEXT, fontFamily: "inherit", outline: "none" }}
              />
              <button onClick={askAI} disabled={aiLoading || !aiQuery.trim()}
                style={{ background: GOLD, color: "#000", border: "none", borderRadius: 8, padding: "12px 24px", fontSize: 12, fontWeight: 700, cursor: aiLoading || !aiQuery.trim() ? "not-allowed" : "pointer", opacity: aiLoading || !aiQuery.trim() ? 0.6 : 1, fontFamily: "inherit" }}>
                {aiLoading ? "..." : "Ask"}
              </button>
              {aiHistory.length > 0 && (
                <button onClick={() => setAiHistory([])}
                  style={{ background: "transparent", color: MUTED, border: `1px solid ${BORDER}`, borderRadius: 8, padding: "12px 16px", fontSize: 11, cursor: "pointer", fontFamily: "inherit" }}>
                  Clear
                </button>
              )}
            </div>
            <div style={{ marginTop: 8, fontSize: 10, color: MUTED }}>
              AI has access to: MTD P&L (Jan 2026), YTD P&L (Jan–Mar 2026), Sales 2025 vs 2026, Rent data, COGS breakdown
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
