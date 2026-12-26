function CategorySelect({ value, onChange }) {
  const categories = [
    { value: "wisdom", label: "Мудрость" },
    { value: "life", label: "Жизнь" },
    { value: "love", label: "Любовь" },
    { value: "humor", label: "Юмор" },
    { value: "success", label: "Успех" },
    { value: "courage", label: "Смелость" },
    { value: "happiness", label: "Счастье" },
  ];

  return (
    <select
      className="select"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    >
      <option value="">Любая</option>
      {categories.map((category) => (
        <option key={category.value} value={category.value}>
          {category.label}
        </option>
      ))}
    </select>
  );
}

export default CategorySelect;
