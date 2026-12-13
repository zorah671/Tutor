// Example sketch: prints each scanned card ID on its own line, which the portfolio demo can read.
// Library: "MFRC522" by GithubCommunity (install from Arduino IDE > Library Manager).
// Change SS_PIN and RST_PIN to match how YOUR reader is wired.
#include <SPI.h>
#include <MFRC522.h>

#define SS_PIN  5
#define RST_PIN 22

MFRC522 rfid(SS_PIN, RST_PIN);

void setup() {
  Serial.begin(115200);   // pick the same baud rate in the website's dropdown
  SPI.begin();
  rfid.PCD_Init();
}

void loop() {
  if (!rfid.PICC_IsNewCardPresent() || !rfid.PICC_ReadCardSerial()) return;

  Serial.print("UID: ");
  for (byte i = 0; i < rfid.uid.size; i++) {
    if (rfid.uid.uidByte[i] < 0x10) Serial.print("0");
    Serial.print(rfid.uid.uidByte[i], HEX);
    Serial.print(i < rfid.uid.size - 1 ? " " : "");
  }
  Serial.println();

  rfid.PICC_HaltA();
  delay(800);
}
