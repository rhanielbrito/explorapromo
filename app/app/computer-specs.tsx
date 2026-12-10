import type { ComputerConfiguration } from "../data/offers";
import styles from "./offer-feed.module.css";

const labels = {
  cpu: "CPU",
  gpu: "GPU",
  ram: "RAM",
  storage: "SSD",
  display: "Tela",
} as const;

const fieldOrder = Object.keys(labels) as Array<keyof typeof labels>;

export default function ComputerSpecs({ fields }: { fields: ComputerConfiguration["fields"] }) {
  return (
    <dl className={styles.specList}>
      {fieldOrder.map((key) => (
        <div key={key}>
          <dt>{labels[key]}</dt>
          <dd>{fields[key] ?? "Não informado"}</dd>
        </div>
      ))}
    </dl>
  );
}
