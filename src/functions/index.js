export function formatUsername(name) {
  const updatedName = name.trim().toLowerCase();
  return updatedName;
}

export function formatRupee(amount) {
    return `₹ ${amount.toLocaleString("en-IN")}/-`;
  }