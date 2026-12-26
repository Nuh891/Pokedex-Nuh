import FactList from "./FactList.jsx";

export default function TrainingFacts({ species }) {
  return (
    <section className="space-y-2">
      <h2 className="text-2xl font-bold">Training facts</h2>

      <FactList
        facts={[
          { label: "Egg groups", value: species.eggGroups.join(", ") },
          { label: "Growth rate", value: species.growthRate },
          { label: "Capture rate", value: `${species.captureRate} of 255` },
          { label: "Base happiness", value: species.baseHappiness },
        ]}
      />
    </section>
  );
}
