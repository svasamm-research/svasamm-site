// How each industry's work really runs, step by step, and what Svasamm One records at each step (Mithun, 31 Dec 2026,
// svasamm#156: "why don't we present the more connected department flows for these pages?"). components/ProcessLine.tsx draws it.
// A step: the drawing (lib/plant.ts), the heading, what happens on the floor, whose record it is, what is recorded, who
// else sees it, and the line it writes on the lot's paper.
// ⛔ `r` says only what the platform does (the page's own features and questions say the same): purchase order, goods received,
// quality check with a deduction, stock by place, issue, batch with material, power and labour, by-products, job work, count,
// transfer, invoice, credit limit, ageing, shifts, overtime, payroll, cost centre, budget. It never runs a furnace, reads a machine or draws a part.
// ⛔ Figures are samples and must add up. No INR, no "godown", no GST here: these pages are read in every country.
import type { SpotName } from "./iso.ts";
import type { Machine } from "./plant.ts";

export type Step = { m: Machine; h: string; p: string; d: SpotName; r: string; to?: SpotName[]; s?: [string, string] };
export type Process = { id: string; name: string; lot: string; g: string; steps: Step[] };

const P = (id: string, name: string, lot: string, g: string, steps: [Machine, string, string, SpotName, string, SpotName[]?, [string, string]?][]): Process =>
  ({ id, name, lot, g, steps: steps.map(([m, h, p, d, r, to, s]) => ({ m, h, p, d, r, to, s })) });
const YEL = "#ffd87a", COR = "#ffb7a5", MIN = "#b9ecd6", SKY = "#c4d8ff", LIL = "#dccfff", LIM = "#d5ee9f";

export const PROCESSES = {
  rolling: P("rolling", "Rolling mill", "Billets to bars", COR, [
    ["billets", "Billets come in", "Cast billets arrive by lorry. They are weighed, and the grade and size are read against the mill certificate.", "purchase", "Goods received against the order. The supplier's bill must match both.", ["stores", "accounts"], ["Billets received", "20,000 kg"]],
    ["furnace", "The furnace heats them", "Billets are soaked to about 1,100 to 1,200 °C. A skin of scale burns off, and fuel is the big cost here.", "production", "The batch opens with its billets, its fuel and its shift.", ["stores"], ["Lost as scale", "400 kg"]],
    ["rolling", "The stands roll them down", "Each pair of rolls makes the bar thinner and longer. The ends are cropped, and a jammed bar becomes scrap.", "production", "Crop ends and scrap are weighed back to stock at a value, so they lower the cost of the bars.", ["stores", "accounts"], ["Crop ends and scrap", "500 kg"]],
    ["cooling", "Bars cool and are cut", "Water hardens the skin, the bars cool on the bed and are cut to length. Samples go for a bend and tensile test.", "quality", "The test is kept with the batch. A batch that fails does not go to good stock.", ["production"], ["Good bars", "19,100 kg"]],
    ["bundles", "Bundles go to the yard", "Bars are bundled by size, tagged and stacked in the yard.", "stores", "Stock by size and place, at what the batch really cost.", ["sales", "accounts"], ["Yield", "95.5%"]],
    ["truckR", "The order is loaded", "Bundles are lifted on, the lorry is weighed and the papers go with the driver.", "dispatch", "Stock goes down, the invoice goes out and the customer's dues go up. Past the credit limit, the sale is stopped first.", ["sales", "stores", "accounts"]],
  ]),
  foundry: P("foundry", "Foundry", "Scrap to castings", YEL, [
    ["scrap", "The charge is made up", "Scrap, pig iron, returns from the last heat and alloys are weighed out to a recipe.", "stores", "Each material is issued to the heat at what it cost.", ["production", "accounts"], ["Charge", "1,000 kg"]],
    ["furnace", "The heat is melted", "The induction furnace melts the charge. A sample is tested, and alloy is added until the grade is right.", "production", "The heat is a batch: its material, its power and its people.", ["people", "accounts"], ["Melting loss", "40 kg"]],
    ["pour", "Metal is poured", "The ladle fills sand moulds before the metal cools. Runners and risers fill too.", "production", "What was poured is recorded against the heat.", [], ["Poured", "960 kg"]],
    ["moulds", "Moulds are broken open", "The castings cool, the sand is shaken out, and runners and risers are cut off to melt again.", "stores", "Returns go back to stock at a value. They are not lost.", ["accounts"], ["Returns", "300 kg"]],
    ["qc", "Castings are checked", "Each one is looked at for cracks and blow holes, and measured.", "quality", "Good and rejected are counted heat by heat, so a bad day shows on its own heat.", ["production"], ["Rejected", "40 kg"]],
    ["lathe", "Machined and sent", "Faces are machined here or at an outside shop, then packed for the customer.", "dispatch", "Goods sent out for job work, and what came back, are on one list. The invoice follows the load.", ["purchase", "stores", "accounts"], ["Good castings", "620 kg"]],
  ]),
  fabrication: P("fabrication", "Fabrication shop", "Plate to a finished job", SKY, [
    ["plates", "Steel for the job comes in", "Plate, beams and pipe are bought for the drawing's list, and tagged with the job.", "purchase", "The order names the job. Goods received are charged to it.", ["stores", "accounts"], ["Steel received", "5,000 kg"]],
    ["cutter", "Plate is cut", "Parts are laid out to waste little. A good offcut is kept for the next job.", "stores", "Steel is issued to the job. A usable offcut goes back to stock.", ["production", "accounts"], ["Offcuts", "350 kg"]],
    ["press", "Bent and drilled", "The press brake bends, and holes are drilled or punched to fit on site.", "production", "Hours and shift are recorded against the job.", ["people"]],
    ["weld", "Fitted and welded", "Parts are tacked, checked square and welded. Electrodes, wire and gas go quickly.", "stores", "Electrodes and gas are issued to the job too, so they are not hidden in overheads.", ["accounts"], ["Electrodes and gas", "issued to the job"]],
    ["paint", "Blasted and painted", "Rust is blasted off, then primer and paint go on. Galvanising is often done outside.", "purchase", "What went out for job work, and what came back, is on one list.", ["stores", "quality"]],
    ["truckG", "Sent to site", "The finished frames are weighed, loaded and sent in the order the site needs them.", "accounts", "Material, labour and outside work on one page: what the job cost, beside its bill.", ["dispatch", "sales"], ["Finished work", "4,650 kg"]],
  ]),
  machining: P("machining", "Machine shop", "Order for 500 parts", SKY, [
    ["desk", "An order comes in", "The customer sends a drawing, a quantity and a date.", "sales", "A job with an owner and a due date, for a customer whose dues you can see.", ["production", "accounts"], ["Ordered", "500 parts"]],
    ["billets", "Bar is drawn from the store", "The right grade and size is cut to blanks, with a few more than the order needs.", "stores", "Bar is issued to the job. What falls below its level is marked for buying.", ["purchase", "production"], ["Blanks cut", "520"]],
    ["lathe", "Turned and milled", "Each part goes through its machines in order. Setting up takes time, so small lots cost more.", "production", "Each step has its work centre, and the hours go to the job.", ["people"]],
    ["qc", "Measured", "The first part is measured before the rest are run, then one in every few.", "quality", "Passed and rejected are kept with the batch.", ["production"], ["Rejected", "14"]],
    ["truckG", "Packed and sent", "Parts are oiled, packed and sent with their papers.", "dispatch", "Stock goes down and the invoice goes out in the same entry.", ["stores", "accounts"], ["Good parts", "506"]],
  ]),
  plastics: P("plastics", "Plastic moulding", "Granules to caps", LIM, [
    ["racks", "Granules in bags", "Resin and colour come in bags. Some resin is dried first, or the part shows marks.", "purchase", "Each grade is received against its order and checked.", ["stores", "quality"], ["Granules used", "500 kg"]],
    ["mould", "The machine moulds", "Granules melt in the barrel and are pushed into the mould. Each shot makes several parts.", "production", "The batch keeps its step, its shift and its material.", ["people", "stores"], ["Runners and rejects", "35 kg"]],
    ["scrap", "Scrap is ground again", "Runners and rejected parts are ground and mixed back in, up to a limit.", "stores", "Regrind is stock with its own value, not a surprise at the year's end.", ["accounts"], ["Back as regrind", "30 kg"]],
    ["qc", "Parts are checked", "Weight, size and colour are checked every hour.", "quality", "The readings are kept with the batch.", ["production"], ["Lost", "5 kg"]],
    ["boxes", "Counted and boxed", "Parts are counted into bags and boxes by weight.", "stores", "Finished stock, at what this batch cost.", ["sales", "accounts"], ["Good parts", "465 kg"]],
    ["truckR", "Sent to the customer", "Boxes go out against the order.", "dispatch", "The stock goes down and the customer's dues go up.", ["accounts", "sales"]],
  ]),
  mixing: P("mixing", "Paints and chemicals", "One batch of paint", LIL, [
    ["weigh", "Weighed to a recipe", "Pigment, binder, solvent and additives are weighed out in order.", "stores", "The recipe says what should go in. What did go in is what is issued.", ["production"], ["Materials in", "1,000 kg"]],
    ["stir", "Mixed and ground", "The batch is stirred and ground until the grain is fine enough.", "production", "Power, labour and the vessel are charged to the batch.", ["people", "accounts"], ["Lost in the vessel", "15 kg"]],
    ["qc", "Tested and corrected", "Thickness, shade and drying are tested. A little is added until it is right.", "quality", "The readings and the correction stay with the batch.", ["production"]],
    ["bottles", "Filled", "Tins and drums are filled, closed and labelled with the batch number.", "production", "Packing material is part of the batch's cost too.", ["stores"], ["Filled", "985 kg"]],
    ["racks", "Stacked in the store", "Drums are stacked by batch number, and the oldest goes first.", "stores", "What is in each store, at what the batches really cost.", ["sales", "accounts"]],
  ]),
  pressing: P("pressing", "Press shop", "Sheet to brackets", YEL, [
    ["plates", "Sheet comes in", "Steel sheet arrives by weight. Thickness and grade are read against the mill certificate.", "purchase", "Received against the order, and matched to the supplier's bill.", ["stores", "accounts"], ["Sheet used", "1,000 kg"]],
    ["press", "Cut and pressed", "The press cuts the blank and gives it its shape. What is left round the blank is scrap. A tool change stops the press.", "production", "The batch keeps its sheet, its press and its hours, and each stop with its reason.", ["people", "stores"], ["Scrap round the blank", "280 kg"]],
    ["weld", "Welded and drilled", "Nuts are welded on and holes are drilled, step by step.", "production", "Each step has its work centre.", ["people"]],
    ["qc", "Measured", "The first piece is measured before the rest are made, then one in every few.", "quality", "Passed and rejected are kept with the batch.", ["production"], ["Rejected", "20 kg"]],
    ["truckG", "Sent for plating", "Parts go to the plater and come back in lots.", "dispatch", "What is still outside stays on one list.", ["stores"]],
    ["boxes", "Counted and packed", "Good parts are packed for the customer's order.", "stores", "Finished stock, at what this batch cost.", ["sales", "accounts"], ["Good brackets", "700 kg"]],
  ]),
  weaving: P("weaving", "Weaving and dyeing", "Yarn to cloth", LIL, [
    ["racks", "Yarn comes in", "Cones arrive by weight. Each count and quality is kept apart.", "purchase", "Received against the order, with the supplier's own lot number.", ["stores", "quality"], ["Yarn used", "1,000 kg"]],
    ["loom", "Woven on the loom", "Yarn is wound on a beam and woven. Beam ends and cut edges are waste, and a broken end stops the loom.", "production", "The lot keeps its yarn, its loom and its shift, and each stop with its reason.", ["people", "stores"], ["Waste at the loom", "30 kg"]],
    ["stir", "Washed and dyed", "Washing takes out what was added for weaving. Then the cloth is dyed to its shade.", "production", "Dyes, steam and labour are charged to the lot.", ["stores", "accounts"], ["Lost in washing", "20 kg"]],
    ["qc", "Checked on the table", "Every length is looked at. Cloth with a fault is set apart.", "quality", "Seconds go to stock at their own value, not mixed with the good cloth.", ["stores"], ["Seconds", "50 kg"]],
    ["bundles", "Folded and stored", "Good cloth is folded or rolled, and labelled.", "stores", "Finished stock, at what this lot cost.", ["sales", "accounts"], ["Good cloth", "900 kg"]],
    ["truckR", "Sent to the buyer", "Cloth goes out against the order.", "dispatch", "The stock goes down and the buyer's dues go up.", ["accounts", "sales"]],
  ]),
  assembly: P("assembly", "Assembly line", "200 pumps", MIN, [
    ["parts", "Parts are collected", "Every part on the list is picked. One missing seal stops the whole line.", "stores", "Parts are issued by the product's list. Short items are marked before the line starts.", ["purchase", "production"], ["Sets of parts", "200"]],
    ["assembly", "Put together", "Each station adds its part and passes it on.", "production", "The batch keeps the parts, the shift and the hours.", ["people"]],
    ["qc", "Tested", "Every piece is run and tested. A failed one is repaired and tested again.", "quality", "Passed, repaired and rejected are kept with the batch.", ["production"], ["Rejected", "3"]],
    ["boxes", "Packed", "Packed with its manual and its number.", "stores", "Finished stock, at the cost of its parts and labour.", ["sales", "accounts"], ["Ready to sell", "197"]],
    ["truckR", "Delivered", "Loaded against the customer's order.", "dispatch", "The invoice goes out with the goods, and the dues go up.", ["sales", "accounts"]],
  ]),
  bakery: P("bakery", "Bakery and biscuits", "One batch of biscuits", YEL, [
    ["weigh", "Flour and sugar come in", "Bags are weighed and the flour is checked for moisture and smell.", "quality", "Only what passes comes into stock, and you pay for what you accepted.", ["stores", "accounts"], ["Dry mix", "500 kg"]],
    ["dough", "Dough is mixed", "Flour, sugar, fat and water are mixed to a recipe, for the right time.", "production", "The recipe says what should be used. The batch shows what was.", ["stores"], ["Dough", "660 kg"]],
    ["oven", "Baked", "The tunnel oven dries the dough. Its water leaves here, and so does weight.", "production", "Fuel, labour and the shift are charged to the batch.", ["people", "accounts"], ["Baked off", "130 kg"]],
    ["packline", "Packed", "Broken pieces are taken out, and packets are weighed and sealed with a date.", "quality", "Packets, broken pieces and wrapper used are counted against the batch.", ["stores"], ["Broken", "20 kg"]],
    ["boxes", "Into the store", "Cartons are stacked so that the oldest goes out first.", "stores", "Finished stock by place, at what the batch really cost.", ["sales", "accounts"], ["Packed", "510 kg"]],
    ["truckR", "Out to dealers", "The van is loaded with each dealer's order.", "dispatch", "One entry: stock down, invoice out, dues up.", ["accounts", "sales"]],
  ]),
  sauces: P("sauces", "Sauces and drinks", "One kettle of sauce", COR, [
    ["lorry", "Fruit and spices come in", "The load is weighed and a sample is cut. Rotten fruit is taken off the weight.", "quality", "The deduction is worked out from the check, and only good weight is paid for.", ["purchase", "accounts"], ["Accepted", "1,200 kg"]],
    ["stir", "Cooked in the kettle", "Pulp, sugar and spices are cooked until thick. Water leaves as steam.", "production", "What went in, the fuel and the shift are on the batch.", ["stores", "people"], ["Cooked", "800 kg"]],
    ["qc", "Tested", "Thickness, sourness and taste are tested before filling.", "quality", "A second person approves the batch before it moves on.", ["production"]],
    ["bottles", "Filled hot and sealed", "Bottles are filled hot, capped and labelled with a batch and date.", "production", "Bottles, caps and labels used are part of the cost.", ["stores"], ["Bottles of 500 g", "1,580"]],
    ["racks", "Held, then released", "Cartons are held until the test is clear.", "stores", "Finished stock by place, at what the kettle really cost.", ["sales", "accounts"], ["Left in the kettle", "10 kg"]],
    ["truckG", "Sent", "Dealers' orders are loaded.", "dispatch", "One entry: stock down, invoice out, dues up.", ["sales", "accounts"]],
  ]),
  grain: P("grain", "Grain mill", "One lorry of paddy", LIM, [
    ["lorry", "Weighed at the gate", "The lorry is weighed full, then empty. The difference is the load.", "purchase", "Both weights are kept with the lorry's number.", ["stores"], ["Paddy", "10,000 kg"]],
    ["weigh", "Checked at the bench", "Moisture and dust are read from a sample. Too much of either means less money.", "quality", "The deduction comes from the reading, not from an argument.", ["purchase", "accounts"]],
    ["soak", "Soaked, steamed and dried", "For parboiled rice, paddy is soaked and steamed, then dried on husk fire.", "production", "Each stage of the batch is on one board, with who approved it.", ["people"]],
    ["husk", "Husked and polished", "Rollers take the husk off, and the polisher takes the bran.", "production", "Rice, brokens, bran and husk are weighed against what should have come out.", ["stores"], ["Rice and brokens", "6,800 kg"]],
    ["sacks", "Bagged and stacked", "Every bag is weighed, stitched and stacked.", "stores", "Rice, bran, husk and bags are all stock with a value.", ["accounts"], ["Bran and husk", "2,900 kg"]],
    ["truckG", "Sold", "The load is weighed again before it leaves.", "dispatch", "The profit of the lot is known the same day.", ["sales", "accounts"], ["Dust and drying", "300 kg"]],
  ]),
  building: P("building", "Building contractor", "One slab of concrete", YEL, [
    ["desk", "The site asks", "The engineer lists cement, steel and sand for the next slab.", "purchase", "The request names the project. The office turns it into an order, inside the budget.", ["accounts"], ["Concrete planned", "60 m³"]],
    ["sitestore", "Material reaches the site", "Cement is stored dry and steel by size. Short loads are common, so every one is counted.", "stores", "Each site is its own store. The bill is paid only for what arrived.", ["purchase", "accounts"], ["Cement received", "420 bags"]],
    ["mixer", "Concrete is mixed", "Cement, sand, stone and water are mixed to the grade, and cubes are taken for testing.", "stores", "Material is issued to the project's cost centre as it is used.", ["accounts"], ["Cement used", "400 bags"]],
    ["tower", "The slab is cast", "Formwork, steel and concrete go in, then 28 days to full strength.", "people", "Labour is punched in at the site. Overtime follows the punches.", ["accounts"], ["Labour", "86 days"]],
    ["finish", "Finished", "Brickwork, plaster, tiles, wiring and paint, often by other firms.", "purchase", "Subcontractors' bills are charged to the same project.", ["accounts"], ["Cement left", "20 bags"]],
    ["coins", "What the project cost", "Every month the owner compares work done with money spent.", "accounts", "Material, labour and subcontractors by project, beside its budget.", ["sales"]],
  ]),
  roadwork: P("roadwork", "Roads and civil work", "One kilometre of road", LIM, [
    ["digger", "Ground is cut and filled", "Machines cut the high ground and fill the low. Diesel is the cost to watch.", "stores", "Diesel and spares are issued to the machine and the project.", ["accounts"], ["Diesel", "2,400 litres"]],
    ["lorry", "Stone and sand arrive", "Tippers bring stone all day. Each load is weighed or measured.", "purchase", "Every load is received against the order, so a trip cannot be billed twice.", ["stores", "accounts"], ["Stone received", "4,900 tonnes"]],
    ["layers", "Laid in layers", "Each layer is spread, watered and rolled before the next.", "stores", "Material issued to the project, stretch by stretch if you keep them apart.", ["accounts"], ["Stone laid", "4,750 tonnes"]],
    ["qc", "Tested", "Thickness and density are tested. A soft patch is dug out and done again.", "quality", "Material that fails its check does not come into stock.", ["purchase"]],
    ["people", "The crew is paid", "Gangs work far from the office, in shifts.", "people", "A supervisor enters the day where there is no machine, and payroll reads it.", ["accounts"], ["Stone left", "150 tonnes"]],
    ["coins", "What the road cost", "The client pays by measured work, often late.", "accounts", "Cost by project, and every unpaid bill by its age.", ["sales"]],
  ]),
  fitout: P("fitout", "Interiors and fit-out", "One office floor", COR, [
    ["desk", "The job is won", "The client agrees the design and a date to move in.", "sales", "A job with an owner, tasks and a due date, and a budget to hold it to.", ["accounts"]],
    ["boxes", "Goods are ordered early", "Tiles, lights, glass and furniture come from many suppliers, some from abroad.", "purchase", "Every order and what is still to come, for this job.", ["stores", "accounts"], ["Orders placed", "38"]],
    ["cutter", "Joinery is made", "Panels, doors and counters are cut and edged in the workshop.", "production", "Board and hardware are issued to the job.", ["stores"]],
    ["finish", "Fitted on site", "Ceilings, floors, electrics and furniture go in, trade after trade.", "people", "Hours at the site go to the job.", ["accounts"], ["Site work", "210 days"]],
    ["coins", "Handed over and billed", "Small faults are fixed, and the last bill goes out.", "accounts", "What the job cost beside what was billed, and what is still unpaid.", ["sales"], ["Orders received", "38"]],
  ]),
  buying: P("buying", "Buying and storing", "One container of goods", SKY, [
    ["desk", "Stock is running low", "The buyer looks at what sells, what is left and how long the supplier takes.", "stores", "An item below its level is marked, with what is already on order.", ["purchase"], ["Ordered", "1,200 cartons"]],
    ["load", "Goods arrive", "Cartons are counted off the lorry. Broken ones are kept aside.", "purchase", "Only what arrived is received. The supplier's rating follows.", ["stores"], ["Received good", "1,188 cartons"]],
    ["sheet", "The bill is checked", "The supplier's bill often says what was ordered, not what came.", "accounts", "Order, goods and bill are matched. The one that differs is marked before you pay.", ["purchase"], ["Billed too many", "12 cartons"]],
    ["racks", "Put away", "Fast goods near the door, slow goods at the back.", "stores", "Stock by warehouse, at its average cost.", ["sales"]],
    ["truckG", "Moved between warehouses", "Stock goes where it is selling.", "stores", "One transfer: down in one place, up in the other.", ["dispatch"], ["Moved to the city", "400 cartons"]],
  ]),
  selling: P("selling", "Selling and delivery", "One dealer's order", MIN, [
    ["desk", "A dealer calls", "They want forty cartons, today, on credit.", "sales", "The customer's page shows what they owe and how much credit is left.", ["accounts"], ["Asked for", "40 cartons"]],
    ["coins", "Is the credit good?", "The old bill may be sixty days late.", "accounts", "An invoice past the credit limit is refused, with the reason.", ["sales"], ["Credit left", "enough for 40"]],
    ["count", "Picked", "Cartons are picked from the shelf and checked against the invoice.", "stores", "The sale takes stock out of the right warehouse.", ["dispatch"]],
    ["truckR", "Delivered", "The van goes round its dealers, and each signs for what they got.", "dispatch", "The invoice goes with the goods, with your country's tax on each line.", ["accounts"], ["Delivered", "40 cartons"]],
    ["calendar", "Paid", "Some pay in a week, some in three months.", "accounts", "A receipt is matched to its bill. What is 30, 60 and 90 days old is one page.", ["sales"], ["Paid on day", "28"]],
  ]),
  trip: P("trip", "One trip", "Base to base", YEL, [
    ["desk", "The trip is opened", "The driver gets cash for the road, and the odometer is read.", "dispatch", "Truck, driver, cash given and the starting reading, on one trip.", ["accounts"], ["Start reading", "84,200 km"]],
    ["load", "Loaded", "The load is weighed, tied and covered, and the customer's papers go with it.", "dispatch", "Each load is booked on the trip, with its freight.", ["sales"], ["Loads", "2"]],
    ["pump", "Diesel", "Diesel is the largest cost on the road.", "purchase", "Every fill is a line on the trip: litres, rate and place.", ["accounts"], ["Diesel", "310 litres"]],
    ["road", "On the road", "Tolls, food, parking, a puncture. The driver writes them in a notebook.", "accounts", "A photograph of the notebook's page becomes a draft, and a person confirms it.", ["dispatch"]],
    ["coins", "Settled", "Back at base, the cash is counted against what was spent.", "accounts", "Freight less diesel, road costs and pay: the trip's own profit.", ["people"], ["End reading", "85,440 km"]],
  ]),
  upkeep: P("upkeep", "Keeping trucks running", "One truck's month", LIL, [
    ["road", "The kilometres add up", "Oil, brakes and tyres wear by distance, not by date.", "dispatch", "Each trip adds its distance to the truck.", [], ["Run this month", "6,200 km"]],
    ["garage", "Service and tyres", "A tyre changed in time costs less than a truck standing still.", "stores", "Service, tyres and spares are on that truck's own page.", ["purchase", "accounts"], ["Tyres changed", "2"]],
    ["calendar", "Papers and instalments", "Insurance, fitness, permit and the loan each have a date.", "accounts", "A reminder comes before a paper or an instalment falls due.", ["dispatch"], ["Papers due", "1"]],
    ["people", "Drivers are paid", "Pay follows the trips and the days.", "people", "Attendance and payroll, in the same books.", ["accounts"]],
    ["coins", "Which truck earns?", "Two trucks on one route can earn very different money.", "accounts", "Each truck's month: its trips less its diesel, service, tyres and pay.", ["dispatch"]],
  ]),
  shops: P("shops", "Warehouse to shop", "One shop's week", COR, [
    ["shelves", "The shelf runs low", "The shop sees gaps before the head office does.", "stores", "The shop raises a request for its own store.", ["purchase"], ["Shop asked for", "60 cartons"]],
    ["desk", "The head office buys", "One order for all shops gets a better rate than ten small ones.", "purchase", "Requests become one purchase order, approved before it goes.", ["accounts"]],
    ["load", "The warehouse receives", "Goods are counted and checked for damage and date.", "stores", "Received against the order. The bill waits until it matches.", ["purchase", "accounts"]],
    ["truckG", "Sent to each shop", "The van drops each shop's share.", "stores", "A transfer: down in the warehouse, up in the shop.", ["dispatch"], ["Shop received", "60 cartons"]],
    ["shop", "Sold at the counter", "Your billing counter sells, as it does today.", "sales", "Svasamm One stays behind the counter: buying, stock, people and books.", ["accounts"]],
  ]),
  stockcount: P("stockcount", "The stock count", "One shop, one evening", SKY, [
    ["calendar", "A day is chosen", "One shop at a time, after closing.", "stores", "A count is opened for one place on one day.", []],
    ["count", "Shelves are counted", "Two people: one counts, one writes. Damaged goods are listed apart.", "stores", "What is counted is entered beside what the books say.", [], ["Books say", "2,140 pieces"]],
    ["qc", "Differences are looked at", "Theft, wrong billing and damage all look the same on paper.", "stores", "Each difference is seen before anybody approves it.", ["accounts"], ["Counted", "2,128 pieces"]],
    ["coins", "The books are put right", "The loss is a cost, and you should see it by shop.", "accounts", "The difference posts to the books at its cost.", ["stores"], ["Missing", "12 pieces"]],
  ]),
  supplies: P("supplies", "Ward supplies", "Gloves for a ward", MIN, [
    ["ward", "A ward runs low", "Gloves, syringes and dressings go every hour, day and night.", "stores", "The ward asks from its own store. What is below its level is marked.", ["purchase"], ["Ward asked for", "40 boxes"]],
    ["desk", "The order is approved", "The office compares what suppliers charged last time.", "purchase", "The request becomes an order after approval, against a budget.", ["accounts"], ["Ordered", "500 boxes"]],
    ["load", "The main store receives", "Boxes are counted and dates are read.", "stores", "Received against the order, and the supplier is rated on time and quantity.", ["purchase"], ["Received", "500 boxes"]],
    ["medstore", "Issued to the ward", "The ward signs for what it takes.", "stores", "A transfer to the ward's store, or an issue charged to the department.", ["accounts"], ["Given to the ward", "40 boxes"]],
    ["coins", "The bill is paid once", "Hospitals buy from many small suppliers, and bills go astray.", "accounts", "Order, goods and bill are matched, and each department sees what it used.", ["purchase"]],
  ]),
  roster: P("roster", "Shifts to salaries", "One nurse's month", LIL, [
    ["calendar", "The roster is made", "Day, evening and night, with nobody on two nights in a row if it can be helped.", "people", "Every person has a shift, from a date.", []],
    ["ward", "The night shift works", "It begins on one day and ends on the next.", "people", "The punch counts on the day the shift began.", [], ["Nights worked", "8"]],
    ["people", "Leave and overtime", "Someone is always ill on a busy day.", "people", "Leave needs a supervisor's yes. Overtime follows the punches.", [], ["Overtime", "6 hours"]],
    ["sheet", "Salaries are run", "Staff, doctors on duty and support people are paid on one day.", "people", "Payroll reads the same attendance, for your country's rules.", ["accounts"], ["Days to pay", "30"]],
    ["coins", "In the books", "Salaries are the largest cost a hospital has.", "accounts", "Posted by department, so you see what each one costs.", []],
  ]),
  equipment: P("equipment", "Machines and equipment", "One X-ray machine", SKY, [
    ["desk", "It is bought", "A large purchase needs more than one signature.", "purchase", "The order waits until the right person approves it.", ["accounts"]],
    ["clinic", "It is put to use", "Fitted, tested and handed to the department.", "accounts", "It goes into the assets register, with its place and its cost.", ["stores"], ["In use from", "1 April"]],
    ["garage", "It is looked after", "A spare part on the shelf saves a day of closed doors.", "stores", "Spares are issued to that machine, so you know what it costs to keep.", ["accounts"], ["Spares this year", "3"]],
    ["coins", "Its value falls", "Every machine wears out on the books too.", "accounts", "Depreciation is charged, and a sale or disposal is recorded.", [], ["Life", "10 years"]],
  ]),
  project: P("project", "A client project", "One project", SKY, [
    ["desk", "The work is agreed", "Scope, fee and dates. Most disputes begin with one of these three.", "sales", "A client, a job, an owner and a due date.", ["people"], ["Agreed", "120 hours"]],
    ["people", "The team does it", "Senior hours cost more, and they run out first.", "people", "Hours go on the job as they are worked.", ["sales"], ["Worked", "134 hours"]],
    ["sheet", "It is billed", "A bill sent a month late is paid a month late.", "accounts", "The invoice carries your country's tax and posts as it goes out.", ["sales"], ["Over the plan", "14 hours"]],
    ["calendar", "Payment is chased", "The oldest bill first.", "accounts", "What is 30, 60 and 90 days old, client by client.", ["sales"]],
    ["coins", "Did it make money?", "The busy client is not always the good one.", "accounts", "Income and cost by team or client, with real salaries in it.", ["people"]],
  ]),
  month: P("month", "The firm's month", "One month end", MIN, [
    ["calendar", "Attendance is closed", "Leave, half days and work from home are settled.", "people", "What is still open is listed before the run, not after.", []],
    ["people", "Salaries are run", "In a services firm, people are most of the cost.", "people", "Payroll from the same attendance, for your country's rules.", ["accounts"]],
    ["sheet", "Suppliers and freelancers", "Rent, software and freelancers' bills.", "accounts", "Each bill is charged to the team or client it was for.", ["purchase"]],
    ["coins", "Teams against budgets", "One team is always over.", "accounts", "Budget, spent and left, team by team.", []],
    ["desk", "The month is locked", "The partners look at one page and decide.", "accounts", "A trial balance, and a lock so that nobody changes a closed month.", []],
  ]),
  truck: P("truck", "Truck gate and weighbridge", "One truck, one receipt", YEL, [
    ["gate", "The truck is known", "Its tag and its number plate are read together. If they do not agree, a person looks.", "purchase", "Time in, truck, driver and the order it belongs to.", ["stores"], ["Truck in at", "10:42"]],
    ["sheet", "Its papers are read", "The delivery note is photographed, and the fields are filled from the photo.", "purchase", "The operator confirms the fields beside the photo.", ["accounts"], ["On the paper", "20,000 kg"]],
    ["bridge", "Weighed without typing", "The scale is read when the truck stands still. Cameras take the truck and the load.", "stores", "First weight, second weight and photos, with the time.", ["quality"], ["From the scale", "19,960 kg"]],
    ["load", "Unloaded in its turn", "The yard screen calls the next truck to its point.", "stores", "Waiting time and unloading time for every truck.", ["production"], ["Difference", "40 kg"]],
    ["control", "Posted to your ERP", "The barrier opens, and the receipt is already on its way.", "accounts", "A receipt in SAP or another ERP, against the right order.", ["purchase", "stores"], ["Typed by hand", "nothing"]],
  ]),
  power: P("power", "Energy", "One shift's electricity", LIM, [
    ["meter", "Every feeder is metered", "Small meters in the panels read each feeder and each large machine.", "production", "Load by area, minute by minute.", [], ["Used in the shift", "9,000 units"]],
    ["furnace", "The big loads show", "A few machines usually explain most of the bill.", "production", "Electricity by machine, beside what it made.", ["accounts"], ["Largest machine", "5,400 units"]],
    ["signal", "Idle running is found", "A machine left on with no work still draws power.", "production", "Hours and units used while nothing was made.", ["people"], ["Used while idle", "600 units"]],
    ["control", "A warning, in time", "The plant is close to the demand it agreed with the supplier.", "production", "A named person is told, with the loads that are running.", ["people"]],
    ["coins", "Cost per tonne", "The same tonne, by day and by night, in one figure.", "accounts", "Energy per unit made, sent to the ERP as a cost.", ["production"], ["Made in the shift", "60 tonnes"], ],
  ]),
  payday: P("payday", "Attendance to payday", "One operator's month", LIL, [
    ["factory", "The shift begins", "A punch at the gate, from a machine or a phone, or the supervisor's entry.", "people", "In and out, judged against the shift.", ["production"], ["Working days in the month", "26"]],
    ["calendar", "Gaps are settled each day", "A missing punch, a day of leave, two extra hours: decided the next morning, not on the last day.", "people", "Leave taken from the balance, and the reason for each gap.", ["production"], ["Paid leave", "2 days"]],
    ["people", "Overtime is approved", "The supervisor approves the hours while everybody still remembers them.", "people", "Overtime hours by day and by rate.", ["production", "accounts"], ["Days worked", "24"]],
    ["sheet", "The pay run", "Pay, additions and deductions are worked out from the days, by the rules set up for your country.", "accounts", "A payslip for each person that opens to the days behind it.", ["people"], ["Overtime", "14 hours"]],
    ["coins", "Paid on the day", "The file goes to the bank, and the cost goes to each department.", "accounts", "Salary cost in the books, by cost centre.", ["production"]],
  ]),
  machine: P("machine", "Machines", "One machine's day", SKY, [
    ["lathe", "The machine is read", "From its controller, or from a sensor on its cable if it is old.", "production", "Running, idle or stopped, with the time.", [], ["Shift", "480 minutes"]],
    ["signal", "It stops", "The lamp turns red, and the clock starts.", "production", "The stop, from the minute it began.", ["people"], ["Stopped", "70 minutes"]],
    ["people", "The operator says why", "One touch: no material, tool change, breakdown or power.", "production", "The reason, from a list the shift helped to write.", ["stores"], ["Waited for material", "45 minutes"]],
    ["garage", "The right person comes", "A long stop is sent to a name, not to a group.", "people", "Who was told, when they came and when it ran again.", ["production"]],
    ["control", "The plan meets the count", "Pieces are counted at the machine, beside the plan.", "production", "Hours and count sent to the job in your ERP.", ["accounts", "sales"], ["Ran for", "410 minutes"]],
  ]),
} satisfies Record<string, Process>;
export type ProcessId = keyof typeof PROCESSES;

/** What an industry or country page shows: the heading over the switch, its processes, and four drawings for the top of the page. */
export const PLANT: Record<string, { h: string; ids: ProcessId[]; hero: [Machine, Machine, Machine, Machine]; alt: string }> = {
  "steel-industry-erp-software": { h: "Three kinds of steel business. One system.", ids: ["rolling", "foundry", "fabrication"], hero: ["furnace", "pour", "rolling", "weld"], alt: "Drawing of a steel plant: a furnace, a ladle pouring into a mould, a rolling stand and a welder at work" },
  "rice-mill-software": { h: "From the paddy lorry to the sold bag", ids: ["grain", "buying", "selling"], hero: ["bridge", "soak", "husk", "sacks"], alt: "Drawing of a rice mill: a weighbridge, a parboiling tank, a rubber-roll husker and bagged rice" },
  "manufacturing-erp-software": { h: "Pick your factory. Follow the work.", ids: ["machining", "plastics", "assembly", "mixing"], hero: ["factory", "mould", "lathe", "assembly"], alt: "Drawing of a factory: a moulding machine, a lathe and an assembly line" },
  "food-manufacturing-software": { h: "From the gate to the packet", ids: ["bakery", "sauces", "grain"], hero: ["oven", "dough", "stir", "packline"], alt: "Drawing of a food plant: an oven, a dough mixer, a cooking kettle and a packing line" },
  "automotive-erp-software": { h: "Three ways to make a part. One system.", ids: ["pressing", "machining", "assembly"], hero: ["press", "lathe", "assembly", "load"], alt: "Drawing of an auto parts factory: a press, a lathe, an assembly line and a lorry being loaded" },
  "chemical-erp-software": { h: "Follow one batch", ids: ["mixing", "buying", "selling"], hero: ["weigh", "stir", "bottles", "racks"], alt: "Drawing of a chemical plant: a weighing scale, a mixing vessel, a filling line and a store of packed goods" },
  "textile-erp-software": { h: "Follow one lot of cloth", ids: ["weaving", "buying", "selling"], hero: ["racks", "loom", "stir", "truckR"], alt: "Drawing of a textile mill: a yarn store, a loom, a dye vessel and a delivery lorry" },
  "plastics-packaging-erp-software": { h: "From the bag to the box", ids: ["plastics", "buying", "selling"], hero: ["racks", "mould", "boxes", "truckG"], alt: "Drawing of a plastics factory: bags of granules, a moulding machine, packed boxes and a delivery van" },
  "construction-erp-software": { h: "From the site store to the bill", ids: ["building", "roadwork", "fitout"], hero: ["tower", "digger", "mixer", "sitestore"], alt: "Drawing of a building site: a tower with a crane, an excavator, a concrete mixer and a site store" },
  "distribution-management-software": { h: "One carton, in and out", ids: ["selling", "buying"], hero: ["racks", "load", "truckR", "coins"], alt: "Drawing of a distributor: a warehouse rack, lorries being loaded and money coming in" },
  "transport-management-software": { h: "Follow one truck", ids: ["trip", "upkeep"], hero: ["road", "pump", "load", "garage"], alt: "Drawing of a transport firm: a truck on the road, at the pump, being loaded and in the garage" },
  "retail-erp-software": { h: "Everything behind the counter", ids: ["shops", "stockcount"], hero: ["shop", "shelves", "truckG", "count"], alt: "Drawing of a retail chain: a shop, full shelves, a delivery van and a stock count" },
  "healthcare-erp-software": { h: "The work behind the ward", ids: ["supplies", "roster", "equipment"], hero: ["clinic", "ward", "medstore", "people"], alt: "Drawing of a hospital's back office: the building, a ward, the medical store and the staff" },
  "consulting-erp-software": { h: "From the brief to the bank", ids: ["project", "month"], hero: ["desk", "people", "sheet", "coins"], alt: "Drawing of a services firm: a desk, a team, an invoice and money coming in" },
  // Plant automation (svasamm#166): these three say what is built for a plant beside its ERP, not what Svasamm One has inside.
  "plant-automation": { h: "Three places where typing stops", ids: ["truck", "power", "machine"], hero: ["gate", "meter", "signal", "control"], alt: "Drawing of a connected plant: a truck at the gate under a camera, a meter panel, a machine with its signal lamp and a control screen" },
  "truck-gate-weighbridge-automation": { h: "Follow one truck through the gate", ids: ["truck"], hero: ["gate", "bridge", "load", "control"], alt: "Drawing of a truck at the gate barrier, on the weighbridge, being unloaded, and the control screen" },
  "factory-energy-monitoring": { h: "Follow one shift's electricity", ids: ["power"], hero: ["meter", "furnace", "control", "coins"], alt: "Drawing of a meter panel, a furnace, a screen with the load and the money saved" },
  "machine-monitoring": { h: "Follow one machine through its day", ids: ["machine"], hero: ["lathe", "signal", "people", "control"], alt: "Drawing of a lathe, a machine with its signal lamp, the shift's people and a control screen" },
  // Inside a country's folder (svasamm#164): that country's own kinds of factory.
  "ae-hr-payroll-software": { h: "From the punch to the 1st", ids: ["payday", "roster"], hero: ["factory", "people", "calendar", "coins"], alt: "Drawing of a payroll month in the UAE: the factory, the staff, the attendance calendar and the wages" },
  "ae-manufacturing-erp-software": { h: "Follow one job through the shop", ids: ["fabrication", "plastics", "machining"], hero: ["weld", "racks", "load", "finish"], alt: "Drawing of a UAE fabrication shop: a welder, a steel store, a lorry being loaded and the finishing bay" },
  "ae-food-erp-software": { h: "From the container to the shelf", ids: ["buying", "sauces", "selling"], hero: ["truckR", "sacks", "packline", "racks"], alt: "Drawing of a UAE food packer: a lorry from the port, bagged grain, a packing line and the warehouse" },
  "sa-hr-payroll-software": { h: "Every site, one pay run", ids: ["payday", "roster"], hero: ["tower", "people", "calendar", "sheet"], alt: "Drawing of a payroll month in Saudi Arabia: a building site, the workers, the attendance calendar and the payslips" },
  "sa-manufacturing-erp-software": { h: "Follow one batch", ids: ["plastics", "rolling", "mixing"], hero: ["mould", "furnace", "bundles", "truckR"], alt: "Drawing of Saudi factories: a moulding machine, a furnace, bundled bars and a loaded lorry" },
  "sa-food-erp-software": { h: "From intake to the season", ids: ["sauces", "bakery", "selling"], hero: ["bridge", "stir", "bottles", "truckG"], alt: "Drawing of a Saudi food plant: intake on a scale, a cooking kettle, a bottling line and a delivery van" },
  "sg-hr-payroll-software": { h: "One team, three sets of rules", ids: ["payday", "roster"], hero: ["assembly", "people", "sheet", "coins"], alt: "Drawing of a payroll month in Singapore: an assembly line, the staff, the payslips and the salaries" },
  "sg-manufacturing-erp-software": { h: "Follow one small batch", ids: ["assembly", "machining", "plastics"], hero: ["parts", "assembly", "lathe", "count"], alt: "Drawing of a Singapore factory: a parts store, an assembly line, a lathe and a stock count" },
  "sg-food-erp-software": { h: "One night in the kitchen", ids: ["bakery", "sauces", "shops"], hero: ["stir", "dough", "packline", "truckG"], alt: "Drawing of a Singapore central kitchen: a cooking kettle, a mixer, a packing line and a delivery van" },
  "uk-hr-payroll-software": { h: "From the clock to the payslip", ids: ["payday", "roster"], hero: ["factory", "calendar", "people", "sheet"], alt: "Drawing of a payroll month in the UK: the factory, the calendar, the team and the payslips" },
  "uk-manufacturing-erp-software": { h: "Follow one job", ids: ["machining", "fabrication", "assembly"], hero: ["lathe", "parts", "weld", "truckG"], alt: "Drawing of a UK workshop: a lathe, a parts store, a welder and a delivery van" },
  "uk-food-erp-software": { h: "Follow one bake", ids: ["bakery", "sauces", "shops"], hero: ["dough", "oven", "packline", "shop"], alt: "Drawing of a UK bakery: a dough mixer, an oven, a packing line and a shop" },
  ae: { h: "How it runs in a UAE business", ids: ["fabrication", "sauces", "selling"], hero: ["weld", "bottles", "racks", "truckR"], alt: "Drawing of UAE businesses: a fabrication shop, a food filling line, a trading warehouse and a delivery lorry" },
  sa: { h: "How it runs in a Saudi business", ids: ["plastics", "building", "buying"], hero: ["mould", "tower", "racks", "mixer"], alt: "Drawing of Saudi businesses: a plastics machine, a building site, a warehouse and a concrete mixer" },
  sg: { h: "How it runs in a Singapore business", ids: ["assembly", "bakery", "project"], hero: ["assembly", "packline", "parts", "desk"], alt: "Drawing of Singapore businesses: an assembly line, a food packing line, a parts store and an office" },
  uk: { h: "How it runs in a UK business", ids: ["machining", "bakery", "fitout"], hero: ["lathe", "oven", "finish", "truckG"], alt: "Drawing of UK businesses: a machine shop, a bakery, a fit-out job and a delivery lorry" },
};

/** A guide that is really a trade's page shows the same processes, under its title. */
export const GUIDE_PLANT: Record<string, { h: string; ids: ProcessId[] }> = {
  "erp-for-manufacturing": { h: "Pick your factory. Follow the work.", ids: ["machining", "plastics", "assembly", "rolling", "foundry"] },
  "erp-for-food-industry": { h: "From the gate to the packet", ids: ["grain", "bakery", "sauces"] },
};
