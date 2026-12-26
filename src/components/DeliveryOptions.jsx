import RadioInput from "./RadioInput";

function DeliveryOptions({ delivery, setDelivery }) {
  const points = [
    { id: "1", name: "Ул. Ленина, д. 4" },
    { id: "2", name: "Ул. Ленина, д. 105" },
    { id: "3", name: "Ул. Республика, д. 56" },
  ];

  return (
    <div className="form-block">
      <div>
        <p className="field-label">Способ получения</p>
        <RadioInput
          radionName="deliveryType"
          trackedValue={delivery.type}
          setTrackedValue={(v) => setDelivery({ ...delivery, type: v })}
          choices={[
            { name: "Самовывоз", value: "pickup" },
            { name: "Курьер", value: "courier" },
          ]}
        />
      </div>

      {delivery.type === "courier" && (
        <div className="conditional-fields">
          <label className="form-field">
            <span className="field-label">Адрес</span>
            <input
              className="input"
              type="text"
              value={delivery.address ?? ""}
              onChange={(e) => {
                setDelivery({ ...delivery, address: e.target.value });
              }}
            />
          </label>

          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={Boolean(delivery.giftWrap)}
              onChange={(e) => {
                setDelivery({ ...delivery, giftWrap: e.target.checked });
              }}
            />
            <span>Подарочная упаковка (+100 руб.)</span>
          </label>
        </div>
      )}

      {delivery.type === "pickup" && (
        <label className="form-field">
          <span className="field-label">Пункт выдачи</span>
          <select
            className="select"
            name="points"
            value={delivery.point ?? ""}
            onChange={(e) =>
              setDelivery({
                ...delivery,
                point: e.target.value,
              })
            }
          >
            <option value="">Выберите пункт выдачи</option>
            {points.map((point) => (
              <option key={point.id} value={point.name}>
                {point.name}
              </option>
            ))}
          </select>
        </label>
      )}
    </div>
  );
}

export default DeliveryOptions;
