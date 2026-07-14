*** Settings ***
Library    SeleniumLibrary
Library    Collections

*** Variables ***
${URL}    https://playground-for-qa.vercel.app/playground
${BROWSER}    chromium
${VIEWPORT_WIDTH}    1920
${VIEWPORT_HEIGHT}    1080
${TIMEOUT}    30s

*** Keywords ***
Open Playground Page
    ${options}=    Evaluate    sys.modules['selenium.webdriver'].ChromeOptions()    sys, selenium.webdriver
    Call Method    ${options}    add_argument    --window-size=${VIEWPORT_WIDTH},${VIEWPORT_HEIGHT}
    Open Browser    ${URL}    browser=${BROWSER}    options=${options}
    Maximize Browser Window
    Set Selenium Timeout    ${TIMEOUT}

Scroll To Section
    [Arguments]    ${section}
    ${el}=    Set Variable    xpath=//*[@data-testid="${section}"]
    Scroll Element Into View    ${el}
    Sleep    500ms

Close Playground Page
    Close Browser
