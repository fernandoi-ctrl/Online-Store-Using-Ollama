import React from 'react';
type Store = {
  id: number;
  name: string;
};

type Props = {
  stores: Store[];
  onSelect: (id: number) => void;
};

export default function StoreMenu({ stores, onSelect }: Props) {
  return (
    <div>
      <h2>Stores</h2>
      {stores.map(store => (
        <button key={store.id} onClick={() => onSelect(store.id)}>
          {store.name}
        </button>
      ))}
    </div>
  );
}
