import React, { useState } from "react";
import style from "../basket/basketPage.module.scss";
import CheckBox from "../../assets/images/basket/Checkbox.png";

const branches = [
  {
    id: 1,
    name: "Nərimanov (Məişət texnikası)",
    address: "Bakı şəhəri, Əhməd Rəcəbli 175, 50C",
  },
  {
    id: 2,
    name: "Nərimanov (Məişət texnikası)",
    address: "Bakı şəhəri, Əhməd Rəcəbli 175, 50C",
  },
  {
    id: 3,
    name: "Nərimanov (Məişət texnikası)",
    address: "Bakı şəhəri, Əhməd Rəcəbli 175, 50C",
  },
  {
    id: 4,
    name: "Nərimanov (Məişət texnikası)",
    address: "Bakı şəhəri, Əhməd Rəcəbli 175, 50C",
  },
  {
    id: 5,
    name: "Nərimanov (Məişət texnikası)",
    address: "Bakı şəhəri, Əhməd Rəcəbli 175, 50C",
  },
];

const BranchModal = ({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) => {
  const [selectedBranch, setSelectedBranch] = useState<number | null>(null);
  const [search, setSearch] = useState("");

  if (!isOpen) return null;

  const filteredBranches = branches.filter((branch) =>
    branch.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className={style.modal_overlay}>
      <div className={style.modal_content}>
        <div className={style.modal_header}>
          <h3>Filialı seç</h3>
          <button onClick={onClose} className={style.close_button}>
            ✕
          </button>
        </div>
        <div className={style.modal_search}>
          <input
            type="text"
            placeholder="Axtar"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className={style.modal_branches}>
          {filteredBranches.map((branch) => (
            <div key={branch.id} className={style.branch_item}>
              <button
                onClick={() => setSelectedBranch(branch.id)}
                className={style.check_box}
              >
                {selectedBranch === branch.id && <img src={CheckBox} />}
              </button>
              <div>
                <strong>{branch.name}</strong>
                <p>{branch.address}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BranchModal;
