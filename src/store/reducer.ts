import { combineReducers } from "@reduxjs/toolkit";
import { appReducer } from "./appSlice";
import breadcrumbBuilderReducer from "./builders/breadcrumbBuilder";
import investorBuilderReducer from "./builders/investorBuilder";
import { graphicsBuilderReducer } from "./builders/graphicsBuilder";
import pitchDeckBuilderReducer from "./builders/pitchDeckBuilder";
import businessContextBuilderReducer from "./builders/businessContextBuilder";
import investorsReducer from "./dumps/investors";
import investorContactsReducer from "./dumps/investorContacts";
import { graphicsReducer } from "./dumps/graphics";
import pitchDecksReducer from "./dumps/pitchDecks";
import pitchDeckSlidesReducer from "./dumps/pitchDeckSlides";
import pitchDeckSlideGuidanceReducer from "./dumps/pitchDeckSlideGuidance";
import pitchDeckIntroSlideGraphicJunctionsReducer from "./dumps/pitchDeckIntroSlideGraphicJunctions";
import pitchDeckSlideStudioReducer from "./dumps/pitchDeckSlideStudio";
import businessContextSectionsReducer from "./dumps/businessContextSections";
import businessFactsReducer from "./dumps/businessFacts";
import currentInvestorReducer from "./current/currentInvestor";
import { currentGraphicReducer } from "./current/currentGraphic";
import { currentStudioEditorReducer } from "./current/currentStudioEditor";
import currentPitchDeckReducer from "./current/currentPitchDeck";

export const rootReducer = combineReducers({
  app: appReducer,
  breadcrumbBuilder: breadcrumbBuilderReducer,
  investors: investorsReducer,
  investorContacts: investorContactsReducer,
  investorBuilder: investorBuilderReducer,
  currentInvestor: currentInvestorReducer,
  graphics: graphicsReducer,
  graphicsBuilder: graphicsBuilderReducer,
  currentGraphic: currentGraphicReducer,
  currentStudioEditor: currentStudioEditorReducer,
  pitchDecks: pitchDecksReducer,
  pitchDeckSlides: pitchDeckSlidesReducer,
  pitchDeckSlideGuidance: pitchDeckSlideGuidanceReducer,
  pitchDeckIntroSlideGraphicJunctions: pitchDeckIntroSlideGraphicJunctionsReducer,
  pitchDeckSlideStudio: pitchDeckSlideStudioReducer,
  businessContextSections: businessContextSectionsReducer,
  businessFacts: businessFactsReducer,
  businessContextBuilder: businessContextBuilderReducer,
  pitchDeckBuilder: pitchDeckBuilderReducer,
  currentPitchDeck: currentPitchDeckReducer,
});
