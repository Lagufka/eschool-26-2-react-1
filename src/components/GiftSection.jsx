function GiftSection({ isGift, setIsGift, giftNote, setGiftNote }) {
  return (
    <div>
      <input
        type="checkbox"
        checked={isGift}
        onChange={(e) => {
          setIsGift(e.target.checked);
        }}
      />
      <label>Это подарок</label>

      {isGift && (
        <>
          <div>
            <textarea value={giftNote} onChange={(e) => setGiftNote(e.target.value)} />
            
            <label>Итоговый текст:</label>
            <p>{giftNote}</p>
          </div>
        </>
      )}
    </div>
  );
}

export default GiftSection;
