import React, { useEffect, useState } from "react";
import style from "../basket/basketPage.module.scss";
import CheckBox from "../../assets/images/basket/Checkbox.png";
import BasketServices from "../basket/basketService/BasketService";

const BranchModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [selectedBranch, setSelectedBranch] = useState<number | null>(null);
  const [search, setSearch] = useState("");
  const [branches, setBranches] = useState<any[]>([]);  
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const getData = async () => {
      try {
        const response = await BasketServices.AllFilials();
        console.log("Gələn data:", response);
        
        setBranches(response.data.data); 
  
        setLoading(false);
      } catch (error) {
        console.log("Məlumat alınmadı:", error);
        setLoading(false);
      }
    };
  
    getData();
  }, []);
  

  if (!isOpen) return null; // ✅ Hook'lardan SONRA erken return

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

        {/* Search input */}
        <div className={style.modal_search}>
          <input
            type="text"
            placeholder="Axtar"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* If loading, show a loading indicator */}
        {loading ? (
          <div className={style.loading}>Yükleniyor...</div>
        ) : (
          <div className={style.modal_branches}>
            {branches.map((branch) => (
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
        )}
      </div>
    </div>
  );
};

export default BranchModal;
