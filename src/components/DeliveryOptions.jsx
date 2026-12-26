import RadioInput from "./RadioInput";

function DeliveryOptions({ delivery, setDelivery }) {
  const points = [
    { id: "1", name: "Ул. Ленина, д. 4" },
    { id: "2", name: "Ул Ленина, д. 105" },
    { id: "3", name: "Ул. Республика, д. 56" },
  ];

  return (
    <div>
      <label>Способ получения: {delivery.type}</label>
      <RadioInput
        radionName="deliveryType"
        trackedValue={delivery.type}
        setTrackedValue={(v) => setDelivery({ ...delivery, type: v })}
        choices={[
          { name: "Самовывоз", value: "pickup" },
          { name: "Курьер", value: "courier" },
        ]}
      />

      {delivery.type === "courier" && (
        <>
          <label>Адрес: {delivery.address}</label>
          <input
            type="text"
            value={delivery.address}
            onChange={(e) => {
              setDelivery({ ...delivery, address: e.target.value });
            }}
          />
          <input
            type="checkbox"
            checked={delivery.giftWrap}
            onChange={(e) => {
              setDelivery({ ...delivery, giftWrap: e.target.checked });
            }}
          />
          <label>Подарочная упаковка (+100 руб.)</label>
        </>
      )}

      {delivery.type === "pickup" && (
        <>
          <label>Адрес ПВЗ: {delivery.point}</label>
          <select
            name="points"
            onChange={(e) =>
              setDelivery({
                ...delivery,
                point: points.find((p) => p.id === e.target.value).name,
              })
            }
          >
            {points.map((point) => (
              <option key={point.id} value={point.id}>
                {point.name}
              </option>
            ))}
          </select>
        </>
      )}
    </div>
  );
}

export default DeliveryOptions;
