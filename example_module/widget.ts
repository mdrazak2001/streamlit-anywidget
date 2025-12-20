import type { AnyModel, RenderProps } from "@anywidget/types"
import "./widget.css"

interface WidgetModel {
  value: number
}

function render({ model, el }: RenderProps<WidgetModel>) {
  // Create function to get current value from model
  let count = () => model.get("value");

  // Create button element
  let btn = document.createElement("button");
  btn.classList.add("bundled-counter-button");
  btn.innerHTML = `Module-based Counter: ${count()}`;

  // Handle click event
  btn.addEventListener("click", () => {
    model.set("value", count() + 1);
    model.save_changes();
    // Update UI immediately
    btn.innerHTML = `Module-based Counter: ${count()}`;
  });

  // Listen for changes from Python
  model.on("change:value", () => {
    console.log("Value changed to:", count());
    btn.innerHTML = `Module-based Counter: ${count()}`;
  });

  // Add to DOM
  el.appendChild(btn);
}
export default { render };
