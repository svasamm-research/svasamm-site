import type { Block, Faq, Feature } from "./types";

// Plant automation beside the client's own ERP (Mithun, 31 Dec 2026, svasamm#166): "complete weighbridge automation keeping SAP
// intact ... without interrupting their SAP and any other ecosystem". One main page and three use cases. The use cases are the
// portfolio deck's (business/marketing/svasamm-portfolio).
// ⛔ It is BUILT FOR EACH PLANT: Svasamm One has none of it inside yet (platform #3289), so no line says the app has it.
// ⛔ Machines, meters and control systems are READ, never controlled. The gate barrier is the one thing that is opened.
// ⛔ No client named, no saving promised in figures, no price. Read in every country: no FASTag in a title, no INR.
export type AutomationSlug = "plant-automation" | "truck-gate-weighbridge-automation" | "factory-energy-monitoring" | "machine-monitoring";
export type AutomationPage = {
  title: string; description: string; ld: [string, string, string, string]; name: string; badge: string; tagline: string; blurb: string;
  ctaPrimary: string; featuresTitle: string; features: Feature[]; builtFor: string[];
  resources: { title: string; intro: string; grid: string; columns: { heading: string; icon: string; links: { title: string; href: string }[] }[] };
  guide: { title: string; sections: Block[] }; faqs: Faq[]; cta: { title: string; body: string; primary: string; secondary?: string };
};
const p = (h: string, text: string): Block => ({ type: "p", h, text });
const f = (icon: string, title: string, body: string): Feature => ({ icon, title, body });

const LINKS = [
  { title: "Plant automation beside your ERP", href: "/plant-automation" },
  { title: "Truck gate and weighbridge automation", href: "/truck-gate-weighbridge-automation" },
  { title: "Factory energy monitoring", href: "/factory-energy-monitoring" },
  { title: "Machine monitoring", href: "/machine-monitoring" },
  { title: "Manufacturing ERP software", href: "/manufacturing-erp-software" },
  { title: "ERP for steel", href: "/steel-industry-erp-software" },
  { title: "Food manufacturing software", href: "/food-manufacturing-software" },
];
const resources = (self: string) => ({ title: "Related pages", intro: "", grid: "1fr", columns: [{ heading: "Plant automation", icon: "ph-plugs-connected", links: LINKS.filter((l) => l.href !== `/${self}`) }] });

const HOW: Block = { type: "list", h: "How a project runs", items: [
  { b: "Visit.", t: "We walk the plant with your people: the gate, the scale, the panels, the network, and what your ERP needs to receive." },
  { b: "Design.", t: "You approve the flow, the hardware list and the points we read, before anything is bought." },
  { b: "Pilot.", t: "One gate, one line or one feeder panel. It runs beside the old way until both give the same figures." },
  { b: "Go live.", t: "Training on each shift, then support with a name behind it. The next gate or line follows when you say so." },
] };
const ERP_SAFE = p("What happens to your SAP or other ERP", "Nothing moves out of it. Your masters, orders, approvals and accounts stay where they are. We send finished records in, such as a receipt with its weights, through the interface your ERP team allows: an API, or a file it picks up. If the link is down, records wait in a queue and go when it is back. Your ERP team can stop the link at any time.");
const READ_ONLY = "Meters, machines and control systems are only read. Nothing we install can start, stop or set a machine.";
const INDIA: Faq = { q: "Do you do this in India and in other countries?", a: "Yes. In India we visit your plant ourselves. In other countries we plan the visit and the local wiring work with you. Pricing in your currency on request, after we have seen the site." };

export const AUTOMATION_PAGES: Record<AutomationSlug, AutomationPage> = {
  "plant-automation": {
    title: "Plant Automation with SAP or Any ERP Kept | Svasamm",
    description: "Automate the truck gate, weighbridge, energy meters, machines and quality checks around the ERP you already run. SAP stays as it is. Start with one gate.",
    ld: ["Plant automation", "Industrial Automation and Integration", "Truck gate, weighbridge, energy, machine and quality data collected at the source and posted to the ERP a plant already uses.", "Plant automation"],
    name: "Plant automation", badge: "Industry 4.0",
    tagline: "Keep your SAP. Automate the plant around it.",
    blurb: "Your ERP is only as good as what is typed into it. We connect the gate, the weighbridge, the meters and the machines, so the figures arrive by themselves.",
    ctaPrimary: "Talk to us",
    featuresTitle: "Nine places to start",
    features: [
      f("ph-truck", "Truck gate", "A camera and an RFID tag know the truck. Papers are read from a photo, and a person confirms them."),
      f("ph-scales", "Weighbridge", "Weight comes straight from the scale, with photos of the truck. Nobody types it and nobody can change it."),
      f("ph-map-trifold", "Yard", "Every truck's place, its waiting time and its unloading time on one screen."),
      f("ph-lightning", "Energy", "A meter on each feeder and each large machine. A warning before the demand limit is crossed, not after the bill."),
      f("ph-factory", "Machines", "Running, idle or stopped, for how long and why. An alert goes to a named person."),
      f("ph-flask", "Quality instruments", "Moisture meters and lab scales send their reading to the lot it belongs to."),
      f("ph-stack", "Tanks, silos and cold rooms", "Level and temperature through the night, with an alert when one drifts."),
      f("ph-package", "Packing lines", "Bags and cartons counted as they pass, and labels printed from the batch."),
      f("ph-plugs-connected", "ERP link", "Receipts, dispatches and readings posted to SAP, Tally or another ERP, the same day."),
    ],
    builtFor: ["Steel and metal plants", "Food and grain factories", "Cement and building materials", "Chemicals and plastics", "Any plant with a weighbridge and an ERP"],
    resources: resources("plant-automation"),
    guide: { title: "Automation without replacing anything", sections: [
      p("What is Industry 4.0, in one line", "Industry 4.0 means that machines, meters and vehicles send their own readings to the systems people work in, so decisions rest on what happened and not on what was written down later. A plant does not need all of it. It needs the two or three places where typing is slow, late or wrong."),
      { type: "table", h: "Where plants lose time, and what changes", cols: ["Place", "Today, in many plants", "After"], rows: [
        ["Gate", "Papers checked by hand, truck number written in a register", "Truck known by its tag and number plate; papers read from a photo"],
        ["Weighbridge", "Weight read off a display and typed", "Weight taken from the scale with a photo and a time"],
        ["ERP entry", "Receipt typed hours later, or next day", "Receipt posted when the truck leaves"],
        ["Electricity", "Known once a month, from the bill", "Seen by feeder and by shift"],
        ["Machines", "Stoppages remembered at the end of the shift", "Each stop recorded with its start, end and reason"],
      ] },
      ERP_SAFE,
      { type: "note", h: "Read, never controlled", text: READ_ONLY + " Your control room keeps its job." },
      HOW,
      p("What we do not do", "We do not rewrite PLC programs, replace SCADA or make hardware. We choose and connect standard meters, cameras, readers and gateways, and we write the software that turns their readings into records your people can use. If your need is better served by a machine maker, we say so."),
      p("With Svasamm One, or without it", "If you have no ERP, or one that covers only accounts, [Svasamm One](/manufacturing-erp-software) can be the system the plant reports to. If you run SAP and are happy with it, keep it. The automation is the same."),
    ] },
    faqs: [
      { q: "Do we have to change our SAP?", a: "No. SAP stays the master for orders, stock and accounts. We send it finished records through the interface your SAP team allows, and your team approves each kind of record before it goes live." },
      { q: "Is this ready software or a project?", a: "It is a project. The parts are standard, but every gate, scale and panel is different, so we survey the site, build for it, and pilot in one place first." },
      { q: "Can your system stop or start our machines?", a: `No. ${READ_ONLY}` },
      { q: "Where should a plant start?", a: "Where typing costs the most. In a plant with many trucks a day that is the gate and the weighbridge. In a plant with a large electricity bill it is energy. One pilot in one place tells you more than a plan for all nine." },
      { q: "What if the internet goes down?", a: "Readings are kept at the plant and sent when the link is back. The gate and the weighbridge keep working." },
      { q: "Can it use the meters and cameras we have?", a: "Often, yes. A meter with a Modbus port and most network cameras can be read. We check each one on the visit and list only what must be bought." },
      INDIA,
    ],
    cta: { title: "Show us one gate or one line", body: "Tell us what your plant makes, which ERP you run and where the typing hurts. We reply with what we would connect first.", primary: "Talk to us" },
  },
  "truck-gate-weighbridge-automation": {
    title: "Truck Gate and Weighbridge Automation for SAP | Svasamm",
    description: "Weighbridge automation with SAP or any ERP kept: trucks known by tag and number plate, papers read from a photo, weights taken from the scale, receipts posted the same day.",
    ld: ["Truck gate and weighbridge automation", "Weighbridge Automation", "Trucks identified at the gate, papers read from a photo, weights taken from the scale with photos, and receipts posted to the plant's ERP.", "Truck gate and weighbridge"],
    name: "Truck gate and weighbridge", badge: "Plant automation",
    tagline: "Truck gate and weighbridge automation, with your ERP kept",
    blurb: "A truck is known at the gate, weighed without typing and out again with the right papers. Your SAP or other ERP gets the receipt the same day.",
    ctaPrimary: "Talk to us",
    featuresTitle: "What we connect",
    features: [
      f("ph-truck", "Truck identity", "An RFID tag on the windscreen and a number plate camera. When the two do not agree, a person decides."),
      f("ph-file-text", "Papers from a photo", "The delivery note and the transit pass are photographed. The fields are read, and the operator confirms them before they count."),
      f("ph-scales", "Weight from the scale", "First and second weight are read from the weighbridge itself, only when the truck is standing still."),
      f("ph-magnifying-glass", "Photos with every weight", "Front, back and load, kept with the time. A question about a slip is settled by looking."),
      f("ph-map-trifold", "Yard queue", "Who is waiting, for which unloading point, and for how long."),
      f("ph-plugs-connected", "Posted to the ERP", "Gate entry, weights and receipt go to SAP or another ERP against the right order."),
    ],
    builtFor: ["Steel and power plants", "Cement and minerals", "Grain, rice and flour mills", "Sugar and food plants", "Any plant with 20 or more trucks a day"],
    resources: resources("truck-gate-weighbridge-automation"),
    guide: { title: "From the gate to the ERP", sections: [
      { type: "table", h: "One truck, step by step", cols: ["Step", "What happens", "What is kept"], rows: [
        ["Before arrival", "The supplier registers the truck and its papers", "Truck, driver, order"],
        ["Gate in", "Tag and number plate are read; papers are photographed", "Time in, photos, the fields read"],
        ["First weight", "The scale is read when the truck stands still", "Gross weight, photos"],
        ["Unloading", "The point calls the next truck", "Waiting time, unloading time"],
        ["Second weight", "The empty truck is weighed", "Tare and net weight"],
        ["Gate out", "The barrier opens when every step is complete", "Time out, slip"],
        ["ERP", "The receipt is posted against its order", "The ERP's own document number"],
      ] },
      p("The checks that matter", "Automation is worth having at a weighbridge because it closes gaps. A truck cannot be weighed twice for one order. A weight that differs from the supplier's paper by more than your limit waits for a person. A tare far from that truck's usual tare is marked. The operator can add a remark, but not change a weight."),
      ERP_SAFE,
      { type: "list", h: "What the site needs", items: [
        { b: "A weighbridge indicator with a data port.", t: "Most have one. We test it on the visit." },
        { b: "Network and power at the gate.", t: "A cable is best. Where there is none, we plan it with you." },
        { b: "Cameras and a tag reader.", t: "Yours if they can be read, new ones where they cannot." },
        { b: "One person who owns the change.", t: "The gate works in three shifts, and each one must be trained." },
      ] },
      HOW,
      p("If you run a rice mill", "The [weighbridge guide for mills](/pages/weighbridge-software.html) explains weighing in and out for paddy, and what to ask any supplier."),
    ] },
    faqs: [
      { q: "Can the weighbridge post to SAP without our operators typing?", a: "Yes, that is the purpose. The weight is read from the scale, joined to the truck and its order, and sent to SAP through the interface your SAP team approves." },
      { q: "Does it read any number plate?", a: "It reads most, and dirt or a broken plate will defeat any camera. That is why the tag comes first and the camera checks it. When both fail, the operator enters the number, and it is marked as entered by hand." },
      { q: "Can FASTag be used in India?", a: "A FASTag is an RFID tag, and a suitable reader can read its number to know the truck. No toll account is touched." },
      { q: "Is the reading of papers always right?", a: "No, and we do not pretend it is. The operator sees the photo beside the fields and confirms them. What it saves is typing, not looking." },
      { q: "Will it work with our present weighbridge?", a: "In most cases, if its indicator has a serial or network port. We test yours before we quote." },
      { q: "How long does a pilot take?", a: "It depends on the wiring, the cameras and your ERP team. We give you the dates after the site visit, not before." },
      INDIA,
    ],
    cta: { title: "Show us your gate", body: "Tell us how many trucks come in a day, how many scales you have and which ERP you run. We reply with a first design and what we need to see.", primary: "Talk to us" },
  },
  "factory-energy-monitoring": {
    title: "Factory Energy Monitoring by Feeder and Machine | Svasamm",
    description: "Energy monitoring for factories: a meter on each feeder and large machine, energy used per unit made, and a warning before your demand limit is crossed. Read only.",
    ld: ["Factory energy monitoring", "Energy Management Software", "Electricity measured by feeder and machine, compared with production, with warnings before the demand limit is crossed.", "Energy monitoring"],
    name: "Energy monitoring", badge: "Plant automation",
    tagline: "Know what each machine costs in electricity",
    blurb: "The bill tells you what the whole plant used last month. Meters on your feeders and large machines tell you what each one is using now.",
    ctaPrimary: "Talk to us",
    featuresTitle: "What you see",
    features: [
      f("ph-lightning", "Load now, by area", "Each feeder and each large machine, minute by minute."),
      f("ph-chart-bar", "Energy per unit made", "Electricity beside production, so a tonne can be compared with a tonne, shift against shift."),
      f("ph-warning", "Demand limit warning", "A message before the plant crosses the demand agreed with the supplier, naming the loads that are running."),
      f("ph-clock", "Idle running", "Machines that draw power while nothing is being made, with the hours and the cost."),
      f("ph-scales", "Power factor", "Watched by the hour, so a failed capacitor is found this week and not on the bill."),
      f("ph-calendar", "Cheaper hours", "Which loads could move to hours with a lower tariff, where your supplier has one."),
    ],
    builtFor: ["Furnaces and rolling mills", "Moulding and machining", "Cold rooms and refrigeration", "Grain and food plants", "Any plant where electricity is a top three cost"],
    resources: resources("factory-energy-monitoring"),
    guide: { title: "From the meter to a decision", sections: [
      p("Why one meter is not enough", "The main meter is right, and it cannot tell you why. If the bill rises by a tenth, was it the furnace, the compressors or more production? Meters one level down answer that. Most plants need fewer than they think: the main feeders and the five or six largest machines usually explain most of the bill."),
      { type: "list", h: "What is installed", items: [
        { b: "Energy meters", t: "in the panels, on the feeders and machines you choose. Your own meters are used where they can be read." },
        { b: "A gateway", t: "that collects the readings and keeps them if the internet is down." },
        { b: "Screens and messages", t: "for the plant head, the electrical team and the shift in charge." },
      ] },
      p("An alert is only useful if somebody acts", "Every alert has an owner, an agreed first step and a time. If it is not acknowledged it goes one level up. It closes when the readings show the problem is gone, not when somebody presses a button. At the month's end you see the alerts, the time each took to close and what it was worth."),
      { type: "table", h: "Questions the readings answer", cols: ["Question", "Reading"], rows: [
        ["Which shift uses more for the same output?", "Energy per unit made, by shift"],
        ["What runs on a Sunday night?", "Load by feeder, by hour"],
        ["Why was there a demand penalty?", "The ten minutes before the peak, machine by machine"],
        ["Is the new compressor better?", "Its energy per hour, before and after"],
      ] },
      { type: "note", h: "Read, never controlled", text: READ_ONLY },
      p("Beside your ERP", "Production comes from the ERP you run, or from a count at the line. Energy per unit can be sent back as a cost figure. Your ERP is otherwise left alone. See [plant automation](/plant-automation) for how the link works."),
      HOW,
    ] },
    faqs: [
      { q: "How much will we save?", a: "We do not promise a figure before we have measured. The first month of readings shows where the waste is, and you decide what is worth changing." },
      { q: "Do we have to stop the plant to fit the meters?", a: "Each panel must be switched off for a short time to be safe. We plan it with your electrical team for a holiday or a shift change, and a qualified electrician does the work." },
      { q: "Can it switch off a machine when the limit is near?", a: `No. It warns a person. ${READ_ONLY}` },
      { q: "Can it read our present meters?", a: "If they have a data port such as Modbus, usually yes. We check them on the visit." },
      { q: "Does it work with SAP?", a: "Yes. Production can be read from SAP and energy per unit sent back, through the interface your SAP team allows." },
      { q: "Is it useful for a small factory?", a: "If electricity is one of your three largest costs, yes. A small plant may need only four or five meters. If it is not, start with the gate or the stores instead." },
      INDIA,
    ],
    cta: { title: "Send us one electricity bill", body: "Tell us what you make and your main machines. We reply with the feeders we would measure first.", primary: "Talk to us" },
  },
  "machine-monitoring": {
    title: "Machine Monitoring: Running, Idle and Stopped | Svasamm",
    description: "Machine monitoring for factories: running, idle and stopped time for each machine, the reason for every stop and an alert to a named person. Beside SAP or any ERP.",
    ld: ["Machine monitoring", "Production Monitoring Software", "Running, idle and stopped time for each machine, with reasons for stops and alerts to a named person.", "Machine monitoring"],
    name: "Machine monitoring", badge: "Plant automation",
    tagline: "See which machine stopped, when and why",
    blurb: "Stoppages are remembered at the end of a shift, and small ones are forgotten. We read the machine itself and ask the operator only for the reason.",
    ctaPrimary: "Talk to us",
    featuresTitle: "What you see",
    features: [
      f("ph-factory", "Running, idle, stopped", "Each machine's state now, and its day as one line."),
      f("ph-list-checks", "The reason for a stop", "The operator picks one: no material, tool change, breakdown, no operator, power."),
      f("ph-bell", "An alert with an owner", "A stop longer than your limit goes to a named person, then one level up."),
      f("ph-chart-bar", "Count against plan", "Pieces or strokes counted at the machine, beside what the shift was meant to make."),
      f("ph-wrench", "Running hours for service", "Service is due by hours run, not by a date somebody guessed."),
      f("ph-plugs-connected", "To the ERP", "Hours and counts sent to the job or order in your ERP."),
    ],
    builtFor: ["Machine shops", "Plastic moulding", "Press and sheet metal shops", "Packing lines", "Mills and process plants"],
    resources: resources("machine-monitoring"),
    guide: { title: "Old machines and new ones", sections: [
      { type: "table", h: "How a machine is read", cols: ["Machine", "How it is read", "What it gives"], rows: [
        ["New, with a network port", "From its controller, read only", "State, count, alarms"],
        ["Older, with a PLC", "From the PLC's port, read only, if the maker allows it", "State and count"],
        ["Old, with neither", "A current sensor on its cable, or a pick-up from its signal lamp", "Running, idle or stopped"],
        ["Packing line", "A light sensor on the belt", "Count"],
      ] },
      p("Start with the machine everybody waits for", "Every plant has one machine that decides the day's output. An hour lost there is an hour lost for the plant, and an hour lost elsewhere often is not. Read that machine first, for one month. The reasons for its stops are usually a short list, and the first two or three explain most of the time."),
      p("What people think of it", "Operators fear that it watches them. Said plainly from the first day, it does the opposite: it shows how often they waited for material, a tool or a decision. The reasons are chosen from a list the shift helped to write."),
      { type: "note", h: "Read, never controlled", text: READ_ONLY },
      ERP_SAFE,
      HOW,
    ] },
    faqs: [
      { q: "Do our machines need to be new?", a: "No. An old machine can be read by a current sensor on its cable, which tells running from idle and stopped." },
      { q: "Does it calculate OEE?", a: "It can, once good and rejected pieces are recorded as well. We suggest starting with stopped time and its reasons, because that is what people can act on." },
      { q: "Will the machine maker's warranty be affected?", a: "We ask the maker before we connect to a controller. Where the answer is no, we use a sensor outside the machine." },
      { q: "Does it work with SAP or another ERP?", a: "Yes. Hours and counts can be sent to the production order, through the interface your ERP team allows. Nothing else in the ERP changes." },
      { q: "Can it predict a breakdown?", a: "Not on the first day, and we will not say it can. Vibration and temperature can show that a bearing is getting worse. That needs months of readings from your own machine." },
      { q: "Who sees the figures?", a: "You decide: the operator sees the machine, the shift in charge sees the line, and the plant head sees the plant." },
      INDIA,
    ],
    cta: { title: "Tell us about your busiest machine", body: "Its make, its age and what stops it most. We reply with how we would read it.", primary: "Talk to us" },
  },
};
