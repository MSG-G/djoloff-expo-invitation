const DAYS = {
  "16": "Mercredi 16 décembre — Cérémonie d’ouverture et cocktail a 16h",
  "17": "Jeudi 17 décembre — Exposition",
  "18": "Vendredi 18 décembre — Exposition",
  "19": "Samedi 19 décembre — Exposition",
};

function doPost(event) {
  let diagnostic = false;
  try {
    const input = JSON.parse(event.postData.contents);
    const properties = PropertiesService.getScriptProperties();
    const secret = properties.getProperty("RSVP_SCRIPT_SECRET");
    if (!secret || input.secret !== secret) {
      return result(false);
    }
    diagnostic = input.diagnose === true;
    if (
      typeof input.name !== "string" || !input.name.trim() || input.name.length > 160 ||
      !Array.isArray(input.days) || input.days.length < 1 || input.days.length > 4 ||
      !input.days.every((day) => Object.prototype.hasOwnProperty.call(DAYS, day)) ||
      !Number.isInteger(input.companions) || input.companions < 0 || input.companions > 10
    ) {
      return result(false);
    }
    const form = FormApp.openById(properties.getProperty("RSVP_FORM_ID"));
    const name = form.getItemById(25700781);
    const nameItem = name.getType() === FormApp.ItemType.PARAGRAPH_TEXT
      ? name.asParagraphTextItem() : name.asTextItem();
    const days = form.getItemById(343980712).asCheckboxItem();
    const companions = form.getItemById(2123401180).asListItem();
    form.createResponse()
      .withItemResponse(nameItem.createResponse(input.name.trim()))
      .withItemResponse(days.createResponse([...new Set(input.days)].map((day) => DAYS[day])))
      .withItemResponse(companions.createResponse(companionLabel(companions, input.companions)))
      .submit();
    return result(true);
  } catch (error) {
    console.error(error.message);
    if (diagnostic) return ContentService.createTextOutput(JSON.stringify({ saved: false, reason: String(error.message) })).setMimeType(ContentService.MimeType.JSON);
    return result(false);
  }
}

function result(saved) {
  return ContentService.createTextOutput(JSON.stringify({ saved }))
    .setMimeType(ContentService.MimeType.JSON);
}

function companionLabel(item, count) {
  const labels = item.getChoices().map((choice) => choice.getValue());
  const original = ["je viendrai seul(e)", "1 personne", "2 personnes"][count];
  return labels.includes(String(count)) ? String(count) : original;
}
