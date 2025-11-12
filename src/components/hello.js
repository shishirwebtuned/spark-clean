<form ref={form} onSubmit={(e) => handleSubmitEmail(e)}>
  <div className={styles.Step}>
    <div className={styles.PersonalDiv}>
      <div className={styles.griditem}>
        <input
          type="text"
          name="Fname"
          placeholder="First Name*"
          onChange={handleChangeFirstName}
          required
          pattern=".{2,}"
        />
        {FnameError && <div className={styles.error}>{FnameError}</div>}
      </div>
      <div className={styles.griditem}>
        <input
          type="text"
          name="Lname"
          pattern=".{2,}"
          placeholder="Last Name*"
          required
          onChange={handleChangeLastName}
        />
        {LnameError && <div className={styles.error}>{LnameError}</div>}
      </div>
      <div className={styles.griditem}>
        <input
          type="email"
          name="Email"
          placeholder="Email*"
          pattern="^[^\s@]+@[^\s@]+\.[^\s@]+$"
          onChange={handleEmailPattern}
          required
        />
        {emailError && <div className={styles.error}>{emailError}</div>}
      </div>
      <div className={styles.griditem}>
        <input
          type="tel" // Use type="tel" for phone numbers
          name="Phone"
          placeholder="Phone*"
          pattern="\d{10}"
          title="Phone number must be exactly 10 digits"
          value={phone}
          onChange={handleChangePhone}
          required
        />
        {phoneError && <div className={styles.error}>{phoneError}</div>}
      </div>
    </div>
  </div>
  <div className={styles.Step}>
    <div className={styles.HomeDiv}>
      <div className={`${styles.griditem} ${styles.span3}`}>
        <input
          type="text"
          name="Address"
          placeholder="Address*"
          pattern=".{2,}"
          required
          onChange={handleChangeAddress}
        />
        {addressError && <div className={styles.error}>{addressError}</div>}
      </div>
      <div className={styles.griditem}>
        <input
          type="number"
          name="Apt_UnitNo"
          placeholder="Apt/UnitNo."
          required
        />
      </div>
      <div className={`${styles.griditem} ${styles.span2}`}>
        <input
          type="text"
          name="Suburb"
          placeholder="Suburb*"
          onChange={handleChangeSuburb}
          pattern=".{2,}"
          required
        />
        {suburbError && <div className={styles.error}>{suburbError}</div>}
      </div>
      <div className={styles.griditem}>
        <select id="State" name="State">
          <option value="" disabled selected>
            State*
          </option>
          <option value="ACT">ACT</option>
          <option value="NSW">NSW</option>
          <option value="NT">NT</option>
          <option value="QLD">QLD</option>
          <option value="SA">SA</option>
          <option value="TAS">TAS</option>
          <option value="VIC">VIC</option>
          <option value="WA">WA</option>
        </select>
      </div>
      <div className={styles.griditem}>
        <input
          type="text"
          name="Post_Code"
          placeholder="Post Code*"
          pattern="[0-9]+"
          title="Post Code must contain only numeric characters (0-9)"
          required
        />
      </div>
    </div>
  </div>
  <div className={styles.Step}>
    <h2>STEP 3: Choose Your Service</h2>

    <div className={styles.ServiceDiv}>
      <div className={`${styles.griditem} ${styles.span2}`}>
        <p style={{ marginBottom: "10px" }}>
          Pick the type of Service you want.
        </p>
        <select
          id="TypeOfCleaning"
          name="TypeOfCleaning"
          onChange={handleTypeOfCleaning}
          value={typeOfCleaningSelected}
          required
        >
          <option value="" disabled hidden>
            Select Type of Cleaning
          </option>
          <option value="Standard Cleaning">Standard Cleaning</option>
          <option value="Move In/Out Clean">Move In/Out Clean</option>
          <option value="Deep Cleaning">Deep Cleaning</option>
        </select>
      </div>

      {/* IF HOURLY SERVICE SELECTED */}

      {typeOfCleaningSelected === "Standard Cleaning" ? (
        <>
          <div className={`${styles.griditem} ${styles.span2}`}>
            <p style={{ marginBottom: "10px" }}>
              Do you want a Hourly Service or Flat Rates . Choose Here
            </p>
            <select
              id="ServiceType"
              name="ServiceType"
              onChange={handleChangeService}
              value={serviceSelected}
              required
            >
              <option value="" disabled hidden>
                Select your Service
              </option>
              <option value="Flat Rate">Flat Rate</option>

              <option value="Hourly Service">Hourly Service - $58/h</option>
            </select>
          </div>
          <div
            className={
              serviceSelected === "Hourly Service"
                ? styles.griditem
                : `${styles.griditem} ${styles.noneDisplay}`
            }
          >
            <select
              id="BedsTime"
              name="Hours"
              onChange={handleHoursonChange}
              value={hoursSelected}
              disabled={serviceSelected !== "Hourly Service"}
            >
              <option value="" disabled hidden>
                Select No. of Hours
              </option>
              <option value="2.5">2.5 Hours</option>
              <option value="3">3 Hours</option>
              <option value="3.5">3.5 Hours</option>
              <option value="4">4 Hours</option>
              <option value="4.5">4.5 Hours</option>
              <option value="5">5 Hours</option>
              <option value="5.5">5.5 Hours</option>
              <option value="6">6 Hours</option>
              <option value="6.5">6.5 Hours</option>
              <option value="7">7 Hours</option>
              <option value="7.5">7.5 Hours</option>
              <option value="8">8 Hours</option>
              <option value="8.5">8.5 Hours</option>
              <option value="9">9 Hours</option>
              <option value="9.5">9.5 Hours</option>
              <option value="10">10 Hours</option>
              <option value="10.5">10.5 Hours</option>
              <option value="11">11 Hours</option>
              <option value="11.5">11.5 Hours</option>
              <option value="12">12 Hours</option>
              <option value="12.5">12.5 Hours</option>
              <option value="13">13 Hours</option>
              <option value="13.5">13.5 Hours</option>
              <option value="14">14 Hours</option>
              <option value="14.5">14.5 Hours</option>
              <option value="15">15 Hours</option>
              <option value="15.5">15.5 Hours</option>
              <option value="16">16 Hours</option>
              <option value="16.5">16.5 Hours</option>
              <option value="17">17 Hours</option>
              <option value="17.5">17.5 Hours</option>
              <option value="18">18 Hours</option>
              <option value="18.5">18.5 Hours</option>
              <option value="19">19 Hours</option>
              <option value="19.5">19.5 Hours</option>
              <option value="20">20 Hours</option>
            </select>
          </div>
        </>
      ) : (
        /* IF OTHER CLEANING IS SELECTED */
        <div className={`${styles.griditem} ${styles.span2}`}>
          <p style={{ marginBottom: "10px" }}>
            Do you want a Hourly Service or Flat Rates . Choose Here
          </p>
          <select
            id="ServiceType"
            name="ServiceType"
            onChange={handleChangeService}
            value={"Flat Rate"}
            required
          >
            <option value="" disabled hidden>
              Select your Service
            </option>
            <option value="Flat Rate">Flat Rate</option>
          </select>
        </div>
      )}
      {/* FLAT RATE */}
      <div className={styles.griditem}>
        <select
          id="Beds"
          name="No_of_Bed"
          onChange={handleBedonChange}
          value={bedSelected}
          disabled={serviceSelected !== "Flat Rate"}
          hidden={serviceSelected === "Hourly Service"}
        >
          <option value="" disabled hidden>
            Select No. of Beds
          </option>
          <option value="1 Bed 1 Bath">1 Bed 1 Bath</option>
          <option value="2 Bed 1 Bath">2 Bed 1 Bath </option>
          <option value="3 Bed 1 Bath">3 Bed 1 Bath</option>
          <option value="4 Bed 1 Bath">4 Bed 1 Bath</option>
          <option value="5 Bed 1 Bath">5 Bed 1 Bath</option>
          <option value="6 Bed 1 Bath">6 Bed 1 Bath</option>
          {typeOfCleaningSelected !== "Standard Cleaning" && (
            <option value="7 Bed 1 Bath">7 Bed 1 Bath</option>
          )}
        </select>
      </div>
    </div>
  </div>

  {serviceSelected === "Flat Rate" ? (
    <div className={styles.Step}>
      <div className={styles.ExtraDiv}>
        <IconContext.Provider value={{ size: "70%" }}>
          {/* ADDITIONAL FULL BATHROOM CLEAN */}
          {typeOfCleaningSelected === "Standard Cleaning" ||
          typeOfCleaningSelected === "Deep Cleaning" ||
          typeOfCleaningSelected === "Move In/Out Clean" ? (
            <div className={`${styles.griditem} ${styles.tooltip}`}>
              <div
                className={
                  !showInput12
                    ? value12 > 0
                      ? `${styles.icons} ${styles.clicked}`
                      : styles.icons
                    : styles.noneDisplay
                }
                onClick={() => handleIconsClick(12)}
              >
                <MdBathroom />
              </div>
              <NumberInput
                defaultValue={0}
                min={0}
                max={6}
                size="lg"
                className={
                  showInput12 ? styles.spinnerinput : styles.noneDisplay
                }
                name="FullBathroom"
                onChange={handleInputChange12}
                value={value12}
              >
                <NumberInputField />
                <NumberInputStepper>
                  <NumberIncrementStepper />
                  <NumberDecrementStepper />
                </NumberInputStepper>
              </NumberInput>
            </div>
          ) : null}

          {/* ADDITIONAL HALF BATHROOM CLEAN */}

          {typeOfCleaningSelected !== "Move In/Out Clean" && (
            <div className={`${styles.griditem} ${styles.tooltip}`}>
              <div
                className={
                  !showInput13
                    ? value13 > 0
                      ? `${styles.icons} ${styles.clicked}`
                      : styles.icons
                    : styles.noneDisplay
                }
                onClick={() => handleIconsClick(13)}
              >
                <MdOutlineBathroom />
              </div>
              <NumberInput
                defaultValue={0}
                min={0}
                max={6}
                size="lg"
                className={
                  showInput13 ? styles.spinnerinput : styles.noneDisplay
                }
                name="HalfBathroom"
                onChange={handleInputChange13}
                value={value13}
              >
                <NumberInputField />
                <NumberInputStepper>
                  <NumberIncrementStepper />
                  <NumberDecrementStepper />
                </NumberInputStepper>
              </NumberInput>
              {/* <input
                          type='number'
                          className={
                            showInput13
                              ? styles.spinnerinput
                              : styles.noneDisplay
                          }
                          onChange={handleInputChange13}
                          min='0'
                          max='6'
                          name='HalfBathroom'
                          value={value13}
                        /> */}
              <p>Additional Half Bathroom - $15 ({value13})</p>
              <span className={styles.tooltiptext}>
                Cleaning a half-bathroom is a delicate balance of precision and
                thoroughness. Begin with the sink and work down to the toilet
                and the floor. Leaving your bathroom clean and flawless
                professionally.
              </span>
            </div>
          )}

          {/* CLEAN REFRIGERATOR */}
          <div
            className={
              typeOfCleaningSelected === "Standard Cleaning" ||
              typeOfCleaningSelected === "Deep Cleaning"
                ? `${styles.griditem} ${styles.tooltip}`
                : styles.noneDisplay
            }
          >
            <div
              className={
                !showInput1
                  ? value1 > 0
                    ? `${styles.icons} ${styles.clicked}`
                    : styles.icons
                  : styles.noneDisplay
              }
              onClick={() => handleIconsClick(1)}
            >
              <RiFridgeFill />
            </div>
            <NumberInput
              defaultValue={0}
              min={0}
              max={6}
              size="lg"
              className={showInput1 ? styles.spinnerinput : styles.noneDisplay}
              name="CleanRefrigerator"
              onChange={handleInputChange1}
              value={value1}
            >
              <NumberInputField />
              <NumberInputStepper>
                <NumberIncrementStepper />
                <NumberDecrementStepper />
              </NumberInputStepper>
            </NumberInput>
            {/* <input
                        type='number'
                        className={
                          showInput1 ? styles.spinnerinput : styles.noneDisplay
                        }
                        onChange={handleInputChange1}
                        min='0'
                        max='6'
                        name='CleanRefrigerator'
                        value={value1}
                        id='1'
                      /> */}
          </div>

          {/* OVEN CLEANING */}
          {typeOfCleaningSelected !== "Move In/Out Clean" && (
            <div className={`${styles.griditem} ${styles.tooltip}`}>
              <div
                className={
                  !showInput2
                    ? value2 > 0
                      ? `${styles.icons} ${styles.clicked}`
                      : styles.icons
                    : styles.noneDisplay
                }
                onClick={() => handleIconsClick(2)}
              >
                <LuMicrowave />
              </div>
              <NumberInput
                defaultValue={0}
                min={0}
                max={6}
                size="lg"
                className={
                  showInput2 ? styles.spinnerinput : styles.noneDisplay
                }
                name="OvenCleaning"
                onChange={handleInputChange2}
                value={value2}
              >
                <NumberInputField />
                <NumberInputStepper>
                  <NumberIncrementStepper />
                  <NumberDecrementStepper />
                </NumberInputStepper>
              </NumberInput>
              {/* <input
                          type='number'
                          className={
                            showInput2
                              ? styles.spinnerinput
                              : styles.noneDisplay
                          }
                          onChange={handleInputChange2}
                          min='0'
                          max='6'
                          name='OvenCleaning'
                          value={value2}
                        /> */}
            </div>
          )}

          {/* SMALL BALCONY */}
          {typeOfCleaningSelected !== "Move In/Out Clean" && (
            <div className={`${styles.griditem} ${styles.tooltip}`}>
              <div
                className={
                  !showInput3
                    ? value3 > 0
                      ? `${styles.icons} ${styles.clicked}`
                      : styles.icons
                    : styles.noneDisplay
                }
                onClick={() => handleIconsClick(3)}
              >
                <MdBalcony />
              </div>
              <NumberInput
                defaultValue={0}
                min={0}
                max={6}
                size="lg"
                className={
                  showInput3 ? styles.spinnerinput : styles.noneDisplay
                }
                name="SmallBalcony"
                onChange={handleInputChange3}
                value={value3}
              >
                <NumberInputField />
                <NumberInputStepper>
                  <NumberIncrementStepper />
                  <NumberDecrementStepper />
                </NumberInputStepper>
              </NumberInput>
            </div>
          )}

          {/* LARGE BALCONY */}
          {typeOfCleaningSelected !== "Move In/Out Clean" && (
            <div className={`${styles.griditem} ${styles.tooltip}`}>
              <div
                className={
                  !showInput4
                    ? value4 > 0
                      ? `${styles.icons} ${styles.clicked}`
                      : styles.icons
                    : styles.noneDisplay
                }
                onClick={() => handleIconsClick(4)}
              >
                <MdBalcony />
              </div>
              <NumberInput
                defaultValue={0}
                min={0}
                max={6}
                size="lg"
                className={
                  showInput4 ? styles.spinnerinput : styles.noneDisplay
                }
                name="LargeBalcony"
                onChange={handleInputChange4}
                value={value4}
              >
                <NumberInputField />
                <NumberInputStepper>
                  <NumberIncrementStepper />
                  <NumberDecrementStepper />
                </NumberInputStepper>
              </NumberInput>
            </div>
          )}

          {/* INTERIOR WINDOW */}
          {typeOfCleaningSelected !== "Move In/Out Clean" && (
            <div className={`${styles.griditem} ${styles.tooltip}`}>
              <div
                className={
                  !showInput5
                    ? value5 > 0
                      ? `${styles.icons} ${styles.clicked}`
                      : styles.icons
                    : styles.noneDisplay
                }
                onClick={() => handleIconsClick(5)}
              >
                <MdOutlineWindow />
              </div>
              <NumberInput
                defaultValue={0}
                min={0}
                max={6}
                size="lg"
                className={
                  showInput5 ? styles.spinnerinput : styles.noneDisplay
                }
                name="InteriorWindow"
                onChange={handleInputChange5}
                value={value5}
              >
                <NumberInputField />
                <NumberInputStepper>
                  <NumberIncrementStepper />
                  <NumberDecrementStepper />
                </NumberInputStepper>
              </NumberInput>
            </div>
          )}

          {/* CARPET STEAM CLEAN */}
          {typeOfCleaningSelected !== "Move In/Out Clean" && (
            <div className={`${styles.griditem} ${styles.tooltip}`}>
              <div
                className={
                  !showInput6
                    ? value6 > 0
                      ? `${styles.icons} ${styles.clicked}`
                      : styles.icons
                    : styles.noneDisplay
                }
                onClick={() => handleIconsClick(6)}
              >
                <GiRedCarpet />
              </div>
              <NumberInput
                defaultValue={0}
                min={0}
                max={6}
                size="lg"
                className={
                  showInput6 ? styles.spinnerinput : styles.noneDisplay
                }
                name="CarpetSteamClean"
                onChange={handleInputChange6}
                value={value6}
              >
                <NumberInputField />
                <NumberInputStepper>
                  <NumberIncrementStepper />
                  <NumberDecrementStepper />
                </NumberInputStepper>
              </NumberInput>
            </div>
          )}

          {/* CEILING TO FLOOR GLASS WINDOW */}
          {typeOfCleaningSelected !== "Move In/Out Clean" && (
            <div className={`${styles.griditem} ${styles.tooltip}`}>
              <div
                className={
                  !showInput8
                    ? value8 > 0
                      ? `${styles.icons} ${styles.clicked}`
                      : styles.icons
                    : styles.noneDisplay
                }
                onClick={() => handleIconsClick(8)}
              >
                <ImMoveDown />
              </div>
              <NumberInput
                defaultValue={0}
                min={0}
                max={6}
                size="lg"
                className={
                  showInput8 ? styles.spinnerinput : styles.noneDisplay
                }
                name="CeilingFloor"
                onChange={handleInputChange8}
                value={value8}
              >
                <NumberInputField />
                <NumberInputStepper>
                  <NumberIncrementStepper />
                  <NumberDecrementStepper />
                </NumberInputStepper>
              </NumberInput>
            </div>
          )}

          {/* DECK CLEANING */}
          {typeOfCleaningSelected !== "Move In/Out Clean" && (
            <div className={`${styles.griditem} ${styles.tooltip}`}>
              <div
                className={
                  value9 === "yes"
                    ? `${styles.icons} ${styles.clicked}`
                    : styles.icons
                }
                onClick={() => handleIconsClick(9)}
              >
                <MdDeck />
              </div>
              <input
                type="text"
                className={styles.spinnerinput}
                onChange={handleInputChange9}
                min="0"
                name="Deck"
                value={value9}
                style={{ display: "none" }}
              />
            </div>
          )}

          {/* EXTRA DIRTY */}
          {typeOfCleaningSelected === "Move In/Out Clean" && (
            <div className={`${styles.griditem} ${styles.tooltip}`}>
              <div
                className={
                  value11 === "yes"
                    ? `${styles.icons} ${styles.clicked}`
                    : styles.icons
                }
                onClick={() => handleIconsClick(11)}
              >
                <MdOutlineWindow />
              </div>
              <input
                type="text"
                className={styles.spinnerinput}
                onChange={handleInputChange11}
                min="0"
                name="ExtraDirty"
                value={value11}
                style={{ display: "none" }}
              />
            </div>
          )}

          {/* EXTRA STOREY */}
          {typeOfCleaningSelected === "Standard Cleaning" ||
          typeOfCleaningSelected === "Deep Cleaning" ||
          typeOfCleaningSelected === "Move In/Out Clean" ? (
            <div className={`${styles.griditem} ${styles.tooltip}`}>
              <div
                className={
                  !showInput18
                    ? value18 > 0
                      ? `${styles.icons} ${styles.clicked}`
                      : styles.icons
                    : styles.noneDisplay
                }
                onClick={() => handleIconsClick(18)}
              >
                <GiFamilyHouse />
              </div>
              <NumberInput
                defaultValue={0}
                min={0}
                max={6}
                size="lg"
                className={
                  showInput18 ? styles.spinnerinput : styles.noneDisplay
                }
                name="ExtraStorey"
                onChange={handleInputChange18}
                value={value18}
              >
                <NumberInputField />
                <NumberInputStepper>
                  <NumberIncrementStepper />
                  <NumberDecrementStepper />
                </NumberInputStepper>
              </NumberInput>
            </div>
          ) : null}

          {/* EXTERIOR WINDOW */}
          {typeOfCleaningSelected !== "Move In/Out Clean" && (
            <div className={`${styles.griditem} ${styles.tooltip}`}>
              <div
                className={
                  !showInput14
                    ? value14 > 0
                      ? `${styles.icons} ${styles.clicked}`
                      : styles.icons
                    : styles.noneDisplay
                }
                onClick={() => handleIconsClick(14)}
              >
                <MdOutlineSensorWindow />
              </div>
              <NumberInput
                defaultValue={0}
                min={0}
                max={6}
                size="lg"
                className={
                  showInput14 ? styles.spinnerinput : styles.noneDisplay
                }
                name="ExteriorWindow"
                onChange={handleInputChange14}
                value={value14}
              >
                <NumberInputField />
                <NumberInputStepper>
                  <NumberIncrementStepper />
                  <NumberDecrementStepper />
                </NumberInputStepper>
              </NumberInput>
            </div>
          )}

          {/* INSIDE CUPBOARD */}
          {typeOfCleaningSelected !== "Move In/Out Clean" && (
            <div className={`${styles.griditem} ${styles.tooltip}`}>
              <div
                className={
                  !showInput15
                    ? value15 > 0
                      ? `${styles.icons} ${styles.clicked}`
                      : styles.icons
                    : styles.noneDisplay
                }
                onClick={() => handleIconsClick(15)}
              >
                <RiFridgeFill />
              </div>
              <NumberInput
                defaultValue={0}
                min={0}
                max={6}
                size="lg"
                className={
                  showInput15 ? styles.spinnerinput : styles.noneDisplay
                }
                name="InsideCupboard"
                onChange={handleInputChange15}
                value={value15}
              >
                <NumberInputField />
                <NumberInputStepper>
                  <NumberIncrementStepper />
                  <NumberDecrementStepper />
                </NumberInputStepper>
              </NumberInput>
            </div>
          )}

          {/* CHANGE BEDSHEET */}
          {typeOfCleaningSelected !== "Move In/Out Clean" && (
            <div className={`${styles.griditem} ${styles.tooltip}`}>
              <div
                className={
                  !showInput16
                    ? value16 > 0
                      ? `${styles.icons} ${styles.clicked}`
                      : styles.icons
                    : styles.noneDisplay
                }
                onClick={() => handleIconsClick(16)}
              >
                <BiSolidBed />
              </div>
              <NumberInput
                defaultValue={0}
                min={0}
                max={6}
                size="lg"
                className={
                  showInput16 ? styles.spinnerinput : styles.noneDisplay
                }
                name="ChangeBedsheet"
                onChange={handleInputChange16}
                value={value16}
              >
                <NumberInputField />
                <NumberInputStepper>
                  <NumberIncrementStepper />
                  <NumberDecrementStepper />
                </NumberInputStepper>
              </NumberInput>
            </div>
          )}

          {/* WET WIPE BLINDS */}
          {typeOfCleaningSelected !== "Move In/Out Clean" && (
            <div className={`${styles.griditem} ${styles.tooltip}`}>
              <div
                className={
                  !showInput17
                    ? value17 > 0
                      ? `${styles.icons} ${styles.clicked}`
                      : styles.icons
                    : styles.noneDisplay
                }
                onClick={() => handleIconsClick(17)}
              >
                <MdBlinds />
              </div>
              <NumberInput
                defaultValue={0}
                min={0}
                max={6}
                size="lg"
                className={
                  showInput17 ? styles.spinnerinput : styles.noneDisplay
                }
                name="WetWipeBlinds"
                onChange={handleInputChange17}
                value={value17}
              >
                <NumberInputField />
                <NumberInputStepper>
                  <NumberIncrementStepper />
                  <NumberDecrementStepper />
                </NumberInputStepper>
              </NumberInput>
            </div>
          )}

          {/* SPOT CLEAN WALLS */}
          {typeOfCleaningSelected !== "Move In/Out Clean" && (
            <div className={`${styles.griditem} ${styles.tooltip}`}>
              <div
                className={
                  !showInput7
                    ? value7 > 0
                      ? `${styles.icons} ${styles.clicked}`
                      : styles.icons
                    : styles.noneDisplay
                }
                onClick={() => handleIconsClick(7)}
              >
                <GiBrickWall />
              </div>
              <NumberInput
                defaultValue={0}
                min={0}
                max={6}
                size="lg"
                className={
                  showInput7 ? styles.spinnerinput : styles.noneDisplay
                }
                name="SpotCleanWalls"
                onChange={handleInputChange7}
                value={value7}
              >
                <NumberInputField />
                <NumberInputStepper>
                  <NumberIncrementStepper />
                  <NumberDecrementStepper />
                </NumberInputStepper>
              </NumberInput>
            </div>
          )}

          {/* PATIO */}
          {typeOfCleaningSelected !== "Move In/Out Clean" && (
            <div className={`${styles.griditem} ${styles.tooltip}`}>
              <div
                className={
                  value10 === "yes"
                    ? `${styles.icons} ${styles.clicked}`
                    : styles.icons
                }
                onClick={() => handleIconsClick(10)}
              >
                <PiTreeEvergreenFill />
              </div>
              <input
                type="text"
                className={styles.spinnerinput}
                onChange={handleInputChange10}
                name="Patio"
                value={value10}
                style={{ display: "none" }}
              />
            </div>
          )}
        </IconContext.Provider>
      </div>
    </div>
  ) : null}

  {/* TIME SELECTION */}
  <div className={styles.Step}>
    <div className={styles.PersonalDiv}>
      <div className={styles.griditem}>
        {/* <input type='text' name="Fname" placeholder='Click to Choose a Date' required /> */}
        <DatePicker
          selected={selectedDate}
          onChange={handleDateChange}
          placeholderText="Choose your date"
          className={styles.DatePicker}
          minDate={minDate}
          name="Date"
          autoComplete="off"
          value={selectedDate}
          filterDate={(date) => {
            // Disable weekends ( Sunday )
            return date.getDay() !== 0;
          }}
          required
        />
        <p id={styles.dateDiv} style={{ fontSize: "15px" }}>
          MM / DD / YYYY
        </p>
      </div>
      <div className={styles.griditem}>
        {/* <select id="Time" name="Time" >
                                        {/* <option value="" disabled hidden>Select a time</option> */}
        {/* {selectedDate && ( */}
        {/* <>
                                            <option value="8am-7pm">8am - 7pm</option>
                                        </> */}

        {/* </select> */}
        <input
          type="text"
          name="Time"
          placeholder="Time"
          value={valueTime}
          disabled
        />
        <p style={{ fontSize: "15px" }}>
          We will get back to you shortly for time confirmation.
        </p>
      </div>
    </div>
  </div>

  {/* TIME SELECTION */}
  {typeOfCleaningSelected === "Move In/Out Clean" ? (
    <></>
  ) : (
    <div className={styles.Step}>
      <h2>STEP 5: How often?</h2>
      <p>
        It's all about matching you with the perfect clean for your home.
        Scheduling is flexible. Cancel or reschedule anytime.
      </p>
      <strong>**Please note discounts occur after first service**</strong>
      <div className={styles.DiscountDiv}>
        <div className={styles.griditem}>
          <div
            className={
              Discount === "One Time Cleaning"
                ? ` ${styles.ColorDiv}`
                : styles.Discountbtn
            }
            onClick={() => handleDiscountClick("One Time Cleaning")}
          >
            One Time Cleaning
          </div>
        </div>
        <div className={styles.griditem}>
          <div
            className={
              Discount === "Weekly - 15% Off"
                ? ` ${styles.ColorDiv}`
                : styles.Discountbtn
            }
            onClick={() => handleDiscountClick("Weekly - 15% Off")}
          >
            Weekly Clean - 15% Off
          </div>
        </div>
        <div className={styles.griditem}>
          <div
            className={
              Discount === "Fortnightly - 10% Off"
                ? ` ${styles.ColorDiv}`
                : styles.Discountbtn
            }
            onClick={() => handleDiscountClick("Fortnightly - 10% Off")}
          >
            Fortnightly Clean - 10% Off
          </div>
        </div>
        <div className={styles.griditem}>
          <div
            className={
              Discount === "Monthly - 5% Off"
                ? ` ${styles.ColorDiv}`
                : styles.Discountbtn
            }
            onClick={() => handleDiscountClick("Monthly - 5% Off")}
          >
            Monthly Clean - 5% Off
          </div>
        </div>
        <input hidden name="Discount" value={Discount} />
      </div>
    </div>
  )}
  <div className={`${styles.Step} ${styles.ExtraStep}`}>
    <h2>Important Extra Information</h2>
    <p>
      Some of our cleaning teams have allergies or other reasons why they can't
      attend homes with pets.
    </p>
    <div className={styles.ExtraInfoDiv}>
      <div className={styles.griditem}>
        <label>Do you have pets? *</label>

        <select id="Pets" name="Pets" required>
          <option value=""></option>

          <option value="Dog">Yes - Dogs</option>
          <option value="Cat">Yes - Cats</option>
          <option value="No">No Pets</option>
          <option value="Dog&Cat">Yes - Dogs & Cats</option>
          <option value="Others">Yes - Others</option>
        </select>
      </div>
      <p>
        If you have time, please let us know as much of the below as possible.
        If not, our team may need to get in touch with you prior to confirming
        your service.
      </p>
      <div className={styles.griditem}>
        <label>How will we get inside your home?</label>
        <select id="Howto" name="How_to_get_inside_home">
          <option value=""></option>

          <option value="I will be home">I will be home</option>
          <option value="I will leave a key">I will leave a key</option>
          <option value="I will provide a lock box/access key">
            I will provide a lock box/access key
          </option>
          <option value="Other - Please Explain Below">
            Other - Please Explain Below
          </option>
        </select>
      </div>
      <div className={styles.griditem}>
        <label>Where can we park?</label>
        <select id="Parking" name="Parking">
          <option value=""></option>

          <option value="I will provide parking on-site">
            I will provide parking on-site
          </option>
          <option value="Free Street Parking">Free Street Parking</option>
          <option value="Paid Street Parking">Paid Street Parking</option>
          <option value="Other - Please Explain Below">
            Other - Please Explain Below
          </option>
        </select>
      </div>
      <div className={styles.griditem}>
        <label>Is your date/time flexible?</label>
        <select id="State" name="DateTimeFlexibility">
          <option value=""></option>

          <option value="Yes - Date and Time">Yes - Date and Time</option>
          <option value="Yes - Date but not Time">
            Yes - Date but not Time
          </option>
          <option value="Yes - Time but not Date">
            Yes - Time but not Date
          </option>
          <option value="No - Not Flexible">No - Not Flexible</option>
          <option value="Yes - See notes">Yes - See notes</option>
        </select>
      </div>
      <div className={styles.griditem}>
        <label>
          For regular services, if your Standard Cleaning team is not available,
          how would you like us to proceed with your service?
        </label>
        <select id="RegularService" name="RegularService">
          <option value=""></option>

          <option value="Arrange a cleaner to cover and do not bother you">
            Arrange a cleaner to cover and do not bother you
          </option>
          <option value="Arrange a cleaner to cover and give you the heads up">
            Arrange a cleaner to cover and give you the heads up
          </option>
          <option value="Contact you to discuss options">
            Contact you to discuss options
          </option>
        </select>
      </div>
      <div className={styles.griditem}>
        <label>When was your house last fully or professionally cleaned?</label>
        <select id="LastCleaned" name="LastCleaned">
          <option value=""></option>
          <option value="Within 1-2 weeks">Within 1-2 weeks</option>
          <option value="Within 2-4 weeks">Within 2-4 weeks</option>
          <option value="Within 1-4 months">Within 1-4 months</option>
          <option value="Over 4 months ago">Over 4 months ago</option>
        </select>
      </div>
    </div>
  </div>
  <div className={styles.Step}>
    <p style={{ fontSize: "18px" }}>General Comments</p>
    <textarea
      type="text"
      name="Comments"
      rows="5"
      placeholder="If there is anything else we should know, please pop it in here. For hourly rates - please let us know your list of priorities so we focus on what us important :-)"
    />
  </div>
  <div className={styles.Step}>
    <div className={styles.griditem}>
      <IconContext.Provider value={{ color: "grey", size: "20px" }}>
        <div className={styles.CardDetailsdiv}>
          <div className={styles.IconInput}>
            <div className={styles.cardLeft}>
              <BsFillCreditCard2FrontFill id="cardIcon" />
              <input
                type="text"
                name="CardNo"
                value={cardNumber}
                onChange={handleChange}
                placeholder="Card number"
                pattern="\d{4}( \d{4}){3}"
                maxLength="19"
                required
              />
            </div>
            <div className={styles.cardRight}>
              <input
                type="text"
                name="MM/YY"
                value={MMYY}
                onChange={handleChangeMY}
                placeholder="MM / YY"
                pattern="(0[1-9]|1[0-2])\/[0-9]{2}"
                title="Please enter a valid MM/YY format (e.g., 06/24)"
                required
              />
              <input
                type="text"
                name="CVC"
                placeholder="CVC"
                value={cvc}
                onChange={handleChangeCVC}
                maxLength="4"
                required
              />
            </div>
          </div>
        </div>
        <img src={CardImage} alt="CardImg" />
      </IconContext.Provider>
    </div>
  </div>
  <div className={`${styles.Step} ${styles.BookingDiv}`}>
    <div className={styles.RightFixedSection}>
      <div className={styles.cardheader}>BOOKING SUMMARY</div>
      <div className={styles.cardbody}>
        <IconContext.Provider value={{ color: "#1239ac", size: "3%" }}>
          <div className={styles.logospan}>
            <BsFillHousesFill />
            <span>{typeOfCleaningSelected}</span>
          </div>
          <div className={styles.logospan}>
            <BsFillHousesFill />
            <span>{serviceSelected}</span>
          </div>
          <div className={styles.logospan}>
            <SlCalender />
            <span>
              {selectedDate
                ? selectedDate.toLocaleDateString()
                : "Choose service date..."}
            </span>
          </div>
          <div className={styles.logospan}>
            <GiCycle />
            <span>{Discount}....</span>
          </div>
        </IconContext.Provider>
      </div>
      <div className={styles.cardFooter}>
        <div className={styles.griditem}>
          <p className={styles.right}>${CCFEE}</p>
          <input hidden name="CCFEE" value={CCFEE} />
        </div>
        <div
          className={
            Discount === "One Time Cleaning"
              ? `${styles.griditem} ${styles.noneDisplay}`
              : styles.griditem
          }
        >
          <h4>FIRST SERVICE</h4>
        </div>
        <div
          className={
            Discount === "One Time Cleaning"
              ? `${styles.griditem} ${styles.noneDisplay}`
              : styles.griditem
          }
        >
          <h1 className={styles.right}>${FirstService}</h1>
          <input hidden name="FirstService" value={FirstService} />
        </div>

        <div className={styles.griditem}>
          {Discount === "One Time Cleaning" ? (
            <h4>TOTAL</h4>
          ) : (
            <h4>ONGOING SERVICE</h4>
          )}
        </div>
        <div className={styles.griditem}>
          <h1 className={styles.right}>${total}</h1>

          <input hidden name="total" value={total} />
        </div>
      </div>
    </div>
  </div>

  <button className={styles.BookNow} type="submit" disabled={loading}>
    {loading ? <Spinner /> : "Book Now"}
  </button>
</form>;
