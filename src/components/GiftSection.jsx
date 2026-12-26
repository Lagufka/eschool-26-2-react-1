function GiftSection({ isGift, setIsGift, giftNote, setGiftNote }) {
  return (
    <div className="form-block">
      <label className="checkbox-label">
        <input
          type="checkbox"
          checked={isGift}
          onChange={(e) => {
            setIsGift(e.target.checked);
          }}
        />
        <span>Это подарок</span>
      </label>

      {isGift && (
        <div className="conditional-fields">
          <label className="form-field">
            <span className="field-label">Текст открытки</span>
            <textarea
              className="textarea"
              rows="3"
              value={giftNote}
              onChange={(e) => setGiftNote(e.target.value)}
            />
          </label>

          <div className="gift-preview">
            <span className="field-label">Итоговый текст</span>
            <p className="gift-preview-text">{giftNote || "Пока пусто"}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default GiftSection;
