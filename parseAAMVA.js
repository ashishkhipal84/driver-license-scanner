export function parseAAMVA(data) {
  const lines = data.split("\n");
  const fields = {};
  lines.forEach((line) => {
    if (line.startsWith("DCS")) fields.lastName = line.slice(3);
    if (line.startsWith("DAC")) fields.firstName = line.slice(3);
    if (line.startsWith("DBB")) fields.dob = line.slice(3);
    if (line.startsWith("DAQ")) fields.licenseNumber = line.slice(3);
    if (line.startsWith("DAI")) fields.city = line.slice(3);
    if (line.startsWith("DAJ")) fields.state = line.slice(3);
    if (line.startsWith("DAK")) fields.zip = line.slice(3);
  });
  return fields;
}