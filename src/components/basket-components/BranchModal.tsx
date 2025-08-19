import React, { useEffect, useState } from "react";
import style from "../basket/basketPage.module.scss";
import CheckBox from "../../assets/images/basket/Checked.svg";
import Unchecked from "../../assets/images/basket/unchecked.svg";
import BasketServices from "../basket/basketService/BasketService";
import { useSelector } from "react-redux";
import { RootState } from "../../redux/store";

const BranchModal = ({
  isOpen,
  onClose,
  onSelectBranch,
  selectedBranch,
}: {
  isOpen: boolean;
  onClose: () => void;
  onSelectBranch: (branch: any) => void;
  selectedBranch: any;
}) => {
  const [branches, setBranches] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const translations = useSelector(
    (state: RootState) => state.translations.data
  );
  useEffect(() => {
    const getData = async () => {
      try {
        const response = await BasketServices.AllFilials();
        setBranches(response.data.data);
        setLoading(false);
      } catch (error) {
        setLoading(false);
      }
    };

    getData();
  }, []);

  if (!isOpen) return null;

  return (
    <div className={style.modal_overlay}>
      <div className={style.modal_content}>
        <div className={style.modal_header}>
          <h3>{translations?.select_branch}</h3>
          <button onClick={onClose} className={style.close_button}>
            ✕
          </button>
        </div>
        {loading ? (
          <div className={style.loading}>Yükleniyor...</div>
        ) : (
          <div className={style.modal_branches}>
            {branches.map((branch) => (
              <div key={branch.id} className={style.branch_item}>
                <button
                  onClick={() => onSelectBranch(branch)}
                  className={style.check_box}
                >
                  {selectedBranch?.id === branch.id ? (
                    <img src={CheckBox} alt="" />
                  ) : (
                    <img src={Unchecked} alt="" />
                  )}
                </button>
                <div onClick={() => onSelectBranch(branch)}>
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
