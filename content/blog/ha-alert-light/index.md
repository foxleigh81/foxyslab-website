---
title: "Build a Home Assistant Alert Light"
description: "A small ESPHome light that glows, pulses and beeps when Home Assistant needs your attention, and goes quiet once you've dealt with it. Every part, every wire and every line of config, from the cat lamp I'm building live on stream."
publishedAt: 2026-12-12
tags: ["home-assistant", "esphome", "esp32", "diy", "live-stream"]
category: "tutorials"
status: "published"
featured: false
videoIds: ["s1Bj5AT2YnA", "_XtNBIiCFZc"]
---

I'm about to get a kitten. And as anyone who has ever met a kitten will tell you, they are tiny, fearless and catastrophically bad at judging risk. The one that keeps me up at night is the toilet. Leave a bathroom door open and a curious kitten will go exploring, and I'm terrified mine will end up in the toilet bowl and drown.

So the bathroom doors need to stay shut. My smart home already knows when a door has been left open. What I wanted was something that tells me in a way I can't ignore: a lamp that flashes and beeps until I go and close the door.

That's what this is: a small ESPHome light that glows, pulses and beeps when Home Assistant needs my attention, and goes quiet once I've dealt with it. I built it live on my very first stream, [Foxy's Lab Live - the first one! Let's build a weird little cat lamp!](https://www.youtube.com/watch?v=s1Bj5AT2YnA), which went about as smoothly as you'd expect for a first stream (the USB gremlins came out to play, and the wiring diagram I started with turned out to be wrong). We didn't get it finished on the night, so I'm picking it back up on Saturday 12 December in [Foxy's Lab Live - Let's build a weird little cat lamp!](https://www.youtube.com/watch?v=_XtNBIiCFZc)

This post is the written version: every part, every wire and every line of config, so you can copy it rather than squint at a video. If you'd rather watch it come together (warts and all), the streams are the place for that.

## What you'll build

A small ESPHome device with an RGB LED and a tiny speaker. Home Assistant tells it when to start an alert and when to stop. The clever bit is that the firmware has two generic actions, so you can add new alerts at any time without reflashing:

- **Alert:** colour, light effect, beep tune, time between beeps, start volume, how fast the volume rises, and maximum volume.
- **Clear:** flashes green for one second, then fades off.

Here's what that looks like in practice:

| Example alert                 | Light              | Sound                         | Clears when      |
| ----------------------------- | ------------------ | ----------------------------- | ---------------- |
| Door left open                | Red, fast pulse    | Beep every 1 s, quiet to loud | The door closes  |
| Reminder (meds, bins, plants) | Purple, slow pulse | Soft beep every 10 s          | You mark it done |

The quiet-to-loud bit is my favourite part. It starts off politely and gets steadily less polite the longer you ignore it (which, frankly, is how every reminder should work).

## Parts

| Part                              | Qty      | Notes                                                                                                                                    |
| --------------------------------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| ESP32-C3 SuperMini                | 1        | Any ESP32 that ESPHome supports with I2S audio will do; pin numbers here are for the C3 SuperMini. The ESP8266 won't work for the audio. |
| MAX98357A I2S amp module          | 1        | Often listed as just "MAX98357 I2S Class D"; same chip.                                                                                  |
| 8 Ω micro speaker                 | 1        | 15–20 mm round, 0.5–1 W.                                                                                                                 |
| 5 mm RGB LED, common cathode      | 1        | 4 legs; the longest is the cathode. Common anode works too (see Step 2).                                                                 |
| Resistor, 100 Ω                   | 1        | Red channel.                                                                                                                             |
| Resistor, 33 Ω                    | 2        | Green and blue channels.                                                                                                                 |
| Thin stranded wire, 28–30 AWG     | ~1 m     | Several colours help.                                                                                                                    |
| Heat-shrink, 1.5–2 mm             | A few cm | For the LED legs and resistor joints.                                                                                                    |
| USB-C cable and 5 V / 1 A charger | 1        | Powers everything.                                                                                                                       |
| Momentary push button (optional)  | 1        | Kill switch; see Step 4.                                                                                                                 |
| Enclosure                         | 1        | See Step 6.                                                                                                                              |

**Tools:** soldering iron and solder, flush cutters, wire strippers, a multimeter, hot glue, double-sided foam tape.

## Before you start

This guide assumes three things are in place.

1. **Home Assistant with ESPHome Device Builder.** ESPHome Device Builder writes and flashes the firmware. It's an app, not part of Home Assistant itself:
   - **Home Assistant OS** (Green, Yellow, a Pi or a VM running HAOS): go to **Settings → Apps → Install app**, find **ESPHome Device Builder**, then **Install** and **Start**, and switch on **Show in sidebar**. Apps were called add-ons before Home Assistant 2026.2; on older versions it's **Settings → Add-ons → Add-on store**.
   - **Home Assistant Container** (Docker): there's no app store, so run the builder as its own container: `docker run -p 6052:6052 -v "$PWD":/config ghcr.io/esphome/esphome`, then open port 6052 in your browser.
2. **A browser that can flash over USB, for the first install only.** Desktop Chrome, Edge or Firefox 151 and newer. Safari and phones can't. The page also has to be HTTPS. If you reach Home Assistant on a plain `http://` address, the USB option won't appear: choose **Manual download** instead and flash the file at **[web.esphome.io](https://web.esphome.io)**. After the first install, updates go over Wi-Fi from any browser.
3. **Basic soldering.** Tinning wires, joining them to pads and legs, and using heat-shrink.

## Wiring

This is the bit that caught me out on the stream, so it's worth getting right before the iron comes out. The diagram is drawn pin for pin, as the parts actually sit on the real boards.

![Wiring diagram for the Home Assistant alert light. The ESP32-C3 SuperMini sits in the middle, component side up with USB-C at the top. On its left: GPIO 6 goes to the amp's BCLK, GPIO 7 to the amp's LRC, GPIO 10 to the amp's DIN, and GPIO 5 goes through a 33 ohm resistor to the LED's blue leg. On its right: 5V goes to the amp's VIN, GND goes to the LED's long leg and also the amp's GND and the kill switch, GPIO 4 goes through a 33 ohm resistor to green, GPIO 3 goes through a 100 ohm resistor to red, and GPIO 1 goes through the optional kill switch to GND. The amp's GAIN and SD pins are not connected, and the speaker connects to the amp's plus and minus terminals.](/images/blog/ha-alert-light/wiring-diagram.png)

Pins are drawn where they physically sit, with the board component side up and USB-C at the top. The labels are printed on the back, where the two rows swap sides, so flip the board to check before you solder. The board's one GND pin feeds the LED's long leg, the amp's GND and the optional kill switch. Leave the amp's GAIN and SD pins unconnected.

If you'd rather work from a list (or you're checking your joints one by one), here's the same wiring as a table:

| ESP32-C3 SuperMini pin | Goes to                                                 |
| ---------------------- | ------------------------------------------------------- |
| 5V                     | Amp VIN                                                 |
| GND                    | LED long leg (cathode), amp GND, kill switch (optional) |
| GPIO 3                 | 100 Ω resistor → LED red                                |
| GPIO 4                 | 33 Ω resistor → LED green                               |
| GPIO 5                 | 33 Ω resistor → LED blue                                |
| GPIO 6                 | Amp BCLK                                                |
| GPIO 7                 | Amp LRC                                                 |
| GPIO 10                | Amp DIN                                                 |
| GPIO 1                 | Kill switch (optional), other side of the switch to GND |

The amp's GAIN and SD pins stay unconnected, and the speaker goes to the amp's + and − terminals.

## Step 1: Get ESPHome onto the board

Flash a bare-bones config first, so the board is on Wi-Fi and in Home Assistant before anything is soldered to it. Every later change can then go over the air (which is a lot less faff than unplugging it from inside a finished enclosure).

1. Skip the pin headers if your enclosure is tight; solder wires straight to the pads.
2. Open **ESPHome Device Builder** from the sidebar → **New device**, name it `alert-light`, choose **ESP32-C3**. The wizard asks for your Wi-Fi details and saves them for you.
3. Plug the board into your computer by USB-C and choose **Plug into this computer**. Not detected? Hold **BOOT**, tap **RESET**, release **BOOT**, try again. No USB option? See "Before you start".
4. Once it's online, click **Edit** on the new device and replace everything with the starter below, **except the encryption key line**: keep the key the wizard generated. Install again (now over Wi-Fi).
5. Home Assistant spots the device: accept it under **Settings → Devices & services**, where it appears as discovered.

```yaml
esphome:
  name: alert-light
  friendly_name: Alert Light

esp32:
  board: esp32-c3-devkitm-1
  variant: esp32c3
  framework:
    type: esp-idf

logger:
  hardware_uart: USB_SERIAL_JTAG

api:
  encryption:
    key: "YOUR-GENERATED-KEY" # keep the key ESPHome made for you

ota:
  - platform: esphome

wifi:
  ssid: !secret wifi_ssid
  password: !secret wifi_password
```

**Pins to avoid on the C3 SuperMini:** GPIO 2, 8 and 9 are boot-strapping pins (8 is also the onboard LED, 9 the BOOT button) and 20/21 are the serial port. This guide uses GPIO 3–7 and 10.

## Step 2: Wire and test the LED

1. **Identify the legs.** The longest leg is the cathode (GND). Check each colour with your multimeter's diode test, black probe on the cathode, before soldering.
2. **Solder a wire to each leg,** as long as your enclosure needs, and heat-shrink each joint.
3. **Wire each colour through its resistor:** red → 100 Ω → GPIO 3, green → 33 Ω → GPIO 4, blue → 33 Ω → GPIO 5, cathode → GND.
4. **Add the light to your config** and install. Switch it on from the device page in Home Assistant and try each colour and effect.

```yaml
output:
  - platform: ledc
    id: led_r
    pin: GPIO3
  - platform: ledc
    id: led_g
    pin: GPIO4
  - platform: ledc
    id: led_b
    pin: GPIO5

light:
  - platform: rgb
    id: status_led
    name: Status LED
    red: led_r
    green: led_g
    blue: led_b
    default_transition_length: 0.3s
    effects:
      - pulse:
          name: Fast Pulse
          transition_length: 0.5s
          update_interval: 0.5s
          min_brightness: 10%
          max_brightness: 100%
      - pulse:
          name: Slow Pulse
          transition_length: 1.5s
          update_interval: 1.5s
          min_brightness: 10%
          max_brightness: 100%
      - strobe:
          name: Flash
```

**Common-anode LED?** The long leg goes to 3.3 V instead of GND, and add `inverted: true` to each of the three outputs.

## Step 3: Wire and test the amp and speaker

1. **Solder the amp:** VIN → 5V, GND → GND, BCLK → GPIO 6, LRC → GPIO 7, DIN → GPIO 10. Leave GAIN and SD unconnected.
2. **Connect the speaker** to the amp's + and − terminals.
3. **Add audio and two test buttons** to your config and install.
4. **Press both buttons.** You should hear the same beep at two clearly different volumes.

```yaml
i2s_audio:
  - id: i2s_out
    i2s_lrclk_pin: GPIO7
    i2s_bclk_pin: GPIO6

speaker:
  - platform: i2s_audio
    id: alert_speaker
    dac_type: external
    i2s_dout_pin: GPIO10

rtttl:
  id: beeper
  speaker: alert_speaker
  gain: 80%

button:
  - platform: template
    name: Test beep quiet
    on_press:
      - speaker.volume_set: 15%
      - rtttl.play: "beep:d=16,o=6,b=200:c"
  - platform: template
    name: Test beep loud
    on_press:
      - speaker.volume_set: 100%
      - rtttl.play: "beep:d=16,o=6,b=200:c"
```

**Both beeps the same volume?** The rising-volume effect won't work with your hardware. Everything else still does: just send `ramp: 0` in your alerts for a constant volume.

**No sound?** Swap the BCLK and LRC wires; it's the most common mix-up.

## Step 4: The full ESPHome config

This is the complete file: Steps 1–3 plus two actions for Home Assistant, `esphome.alert_light_alert` and `esphome.alert_light_clear`. **Alert** sets the light and starts a loop that beeps, waits, and turns the volume up a step each time. **Clear** stops it, flashes green, then fades off. It does nothing if no alert is running, so it's safe to call any time.

```yaml
esphome:
  name: alert-light
  friendly_name: Alert Light

esp32:
  board: esp32-c3-devkitm-1
  variant: esp32c3
  framework:
    type: esp-idf

logger:
  hardware_uart: USB_SERIAL_JTAG

ota:
  - platform: esphome

wifi:
  ssid: !secret wifi_ssid
  password: !secret wifi_password

# ---------- LED ----------
output:
  - platform: ledc
    id: led_r
    pin: GPIO3
  - platform: ledc
    id: led_g
    pin: GPIO4
  - platform: ledc
    id: led_b
    pin: GPIO5

light:
  - platform: rgb
    id: status_led
    name: Status LED
    red: led_r
    green: led_g
    blue: led_b
    default_transition_length: 0.3s
    effects:
      - pulse:
          name: Fast Pulse
          transition_length: 0.5s
          update_interval: 0.5s
          min_brightness: 10%
          max_brightness: 100%
      - pulse:
          name: Slow Pulse
          transition_length: 1.5s
          update_interval: 1.5s
          min_brightness: 10%
          max_brightness: 100%
      - strobe:
          name: Flash

# ---------- Sound ----------
i2s_audio:
  - id: i2s_out
    i2s_lrclk_pin: GPIO7
    i2s_bclk_pin: GPIO6

speaker:
  - platform: i2s_audio
    id: alert_speaker
    dac_type: external
    i2s_dout_pin: GPIO10

rtttl:
  id: beeper
  speaker: alert_speaker
  gain: 80%

# ---------- Alert state ----------
globals:
  - id: alert_active
    type: bool
    initial_value: "false"
  - id: alert_vol
    type: float
    initial_value: "0.1"
  - id: alert_max_vol
    type: float
    initial_value: "1.0"
  - id: alert_ramp
    type: float
    initial_value: "0.0"
  - id: alert_interval
    type: int
    initial_value: "1000"
  - id: alert_tune
    type: std::string
    initial_value: '"beep:d=16,o=6,b=200:c"'

script:
  - id: alert_loop
    mode: restart
    then:
      - while:
          condition:
            lambda: "return id(alert_active);"
          then:
            - speaker.volume_set: !lambda "return id(alert_vol);"
            - rtttl.stop
            - rtttl.play: !lambda "return id(alert_tune);"
            - delay: !lambda "return id(alert_interval);"
            - lambda: |-
                id(alert_vol) = std::min(id(alert_max_vol), id(alert_vol) + id(alert_ramp));

# ---------- Home Assistant actions ----------
api:
  encryption:
    key: "YOUR-GENERATED-KEY" # keep the key ESPHome made for you
  actions:
    - action: alert
      variables:
        red: float # 0.0 to 1.0
        green: float
        blue: float
        effect: string # Fast Pulse, Slow Pulse, Flash or None
        tune: string # an RTTTL string
        interval_ms: int # time between beeps
        start_volume: float # 0.0 to 1.0
        ramp: float # added after each beep (0 = constant)
        max_volume: float # 0.0 to 1.0
      then:
        - lambda: |-
            id(alert_active) = true;
            id(alert_vol) = start_volume;
            id(alert_max_vol) = max_volume;
            id(alert_ramp) = ramp;
            id(alert_interval) = interval_ms;
            id(alert_tune) = tune;
        - light.turn_on:
            id: status_led
            red: !lambda "return red;"
            green: !lambda "return green;"
            blue: !lambda "return blue;"
            brightness: 100%
            effect: !lambda "return effect;"
        - script.execute: alert_loop
    - action: clear
      then:
        # only acts if an alert is running
        - if:
            condition:
              lambda: "return id(alert_active);"
            then:
              - lambda: "id(alert_active) = false;"
              - script.stop: alert_loop
              - rtttl.stop
              - light.turn_on:
                  id: status_led
                  red: 0%
                  green: 100%
                  blue: 0%
                  brightness: 100%
                  effect: None
                  transition_length: 0s
              - delay: 1s
              - light.turn_off:
                  id: status_led
                  transition_length: 1s
```

### Beep tunes

Tunes use RTTTL, the old mobile ringtone format (Nokia came up with it, back when typing in your own ringtone note by note was a perfectly normal way to spend an evening). Lower octaves and longer notes sound softer.

| Tune       | RTTTL string                 | Good for             |
| ---------- | ---------------------------- | -------------------- |
| Sharp beep | `beep:d=16,o=6,b=200:c`      | Urgent alerts        |
| Soft beep  | `soft:d=8,o=5,b=100:e`       | Gentle reminders     |
| Chirp      | `chirp:d=32,o=6,b=180:g,e,c` | Something friendlier |

### Optional: kill switch

A momentary push button between **GPIO 1** and **GND** stops any alert instantly, even if Home Assistant is down. No resistor needed. Add this to your config:

```yaml
binary_sensor:
  - platform: gpio
    name: Kill switch
    pin:
      number: GPIO1
      mode:
        input: true
        pullup: true
      inverted: true
    filters:
      - delayed_on: 50ms # ignore switch bounce
    on_press:
      - lambda: "id(alert_active) = false;"
      - script.stop: alert_loop
      - rtttl.stop
      - light.turn_off:
          id: status_led
          transition_length: 0s
```

Also add `reboot_timeout: 0s` under `api:`. Otherwise ESPHome reboots the device after 15 minutes without Home Assistant, putting it in a reboot loop during an outage. A press resets the same state **clear** does, so the next alert still works.

## Step 5: Trigger it from Home Assistant

Test first: in **Developer tools → Actions** (in the sidebar, or under **Settings** if your sidebar doesn't show it), switch to YAML mode and run the action below. Then run `action: esphome.alert_light_clear` to stop it. At these numbers the beep climbs from 5% to full volume over about 19 seconds.

```yaml
action: esphome.alert_light_alert
data:
  red: 1
  green: 0
  blue: 0
  effect: Fast Pulse
  tune: "beep:d=16,o=6,b=200:c"
  interval_ms: 1000
  start_volume: 0.05
  ramp: 0.05
  max_volume: 1
```

Then build an automation for each alert. This one starts the alert when a door has been open for two minutes and clears it when the door closes. Swap in your own sensor.

```yaml
alias: Alert light - door left open
triggers:
  - trigger: state
    entity_id: binary_sensor.bathroom_door
    to: "on"
    for:
      minutes: 2
    id: opened
  - trigger: state
    entity_id: binary_sensor.bathroom_door
    to: "off"
    id: closed
actions:
  - choose:
      - conditions:
          - condition: trigger
            id: opened
        sequence:
          - action: esphome.alert_light_alert
            data:
              red: 1
              green: 0
              blue: 0
              effect: Fast Pulse
              tune: "beep:d=16,o=6,b=200:c"
              interval_ms: 1000
              start_volume: 0.05
              ramp: 0.05
              max_volume: 1
      - conditions:
          - condition: trigger
            id: closed
        sequence:
          - action: esphome.alert_light_clear
mode: restart
```

**Using Node-RED?** Same idea: an **events: state** node (with a **For** delay) into an **action** node calling `esphome.alert_light_alert` with the same data, and a second pair that calls `esphome.alert_light_clear`.

**One alert at a time:** a new alert replaces the one that's running, and a clear stops whatever's running.

## Step 6: Find a suitable enclosure

Anything that fits the parts and lets light and sound out will do: a small project box, a frosted jar, a lamp shade, a figurine or a 3D-printed case. (Mine is going into a cat lamp, because of course it is.) What to look for:

- **Light that diffuses.** White or frosted plastic, or thin light-coloured material, spreads the LED into a soft glow. Clear plastic shows a harsh dot; dark or thick material swallows the light.
- **An opening for the speaker.** A few holes or a slot near it, or face it at a gap. A fully sealed box is muffled.
- **No metal.** Metal blocks Wi-Fi.
- **A way in for the USB cable,** and some way back inside so you can fix a wire later.
- **Room for the board, amp and speaker:** roughly 50 × 30 × 12 mm is enough if they sit side by side.

Mount the board and amp with double-sided foam tape, glue the speaker in place by its rim, and fix the LED with a dab of hot glue so it sits in the middle of the area you want to glow.

## Final checks

- [ ] Device online in Home Assistant
- [ ] Red, green, blue and purple light correctly; all three effects work
- [ ] Quiet and loud test beeps sound different
- [ ] Alert from Developer tools pulses and beeps; clear flashes green and fades
- [ ] Your automation starts and clears the alert from the real sensor
- [ ] After unplugging and replugging, it reconnects and stays dark until the next alert

## Troubleshooting

| Symptom                     | Likely cause                      | Fix                                                |
| --------------------------- | --------------------------------- | -------------------------------------------------- |
| Board not detected over USB | Not in download mode              | Hold BOOT, tap RESET, release BOOT                 |
| Wrong colours               | LED legs in a different order     | Swap the GPIO numbers in the `output:` section     |
| LED barely lights           | Common-anode LED wired as cathode | Long leg to 3.3 V, `inverted: true` on the outputs |
| No sound                    | BCLK and LRC swapped              | Swap GPIO 6 and 7 in the config, or the wires      |
| Volume never changes        | Volume control not supported      | Use `ramp: 0` for a constant volume                |
| Reboots when it beeps       | Weak USB supply                   | Use a 5 V / 1 A charger, not a laptop port         |
| Alert never clears          | Clear trigger not firing          | Check the automation trace in Home Assistant       |

## That's your lot

That's everything you need to build your own. If you get stuck, or you come up with an alert I haven't thought of, come and tell me about it in the [Discord](https://discord.gg/foxyslab) or in the comments on the stream. And if you build one into something weirder than a cat lamp, I want to see it.
