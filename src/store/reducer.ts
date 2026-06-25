import { combineReducers } from "@reduxjs/toolkit";
import { appReducer } from "./appSlice";
import breadcrumbBuilderReducer from "./builders/breadcrumbBuilder";
import investorBuilderReducer from "./builders/investorBuilder";
import { graphicsBuilderReducer } from "./builders/graphicsBuilder";
import pitchDeckBuilderReducer from "./builders/pitchDeckBuilder";
import investorsReducer from "./dumps/investors";
import investorContactsReducer from "./dumps/investorContacts";
import { graphicsReducer } from "./dumps/graphics";
import pitchDecksReducer from "./dumps/pitchDecks";
import pitchDeckSlidesReducer from "./dumps/pitchDeckSlides";
import pitchDeckDataPointsReducer from "./dumps/pitchDeckDataPoints";
import pitchDeckSlideGuidanceReducer from "./dumps/pitchDeckSlideGuidance";
import pitchDeckIntroSlideGraphicJunctionsReducer from "./dumps/pitchDeckIntroSlideGraphicJunctions";
import pitchDeckSlideCoachTranscriptDataPointJunctionsReducer from "./dumps/pitchDeckSlideCoachTranscriptDataPointJunctions";
import pitchDeckSlideStudioReducer from "./dumps/pitchDeckSlideStudio";
import transcriptDataPointsReducer from "./dumps/transcriptDataPoints";
import youtubeTranscriptsReducer from "./dumps/youtubeTranscripts";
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
  pitchDeckDataPoints: pitchDeckDataPointsReducer,
  pitchDeckSlideGuidance: pitchDeckSlideGuidanceReducer,
  pitchDeckIntroSlideGraphicJunctions: pitchDeckIntroSlideGraphicJunctionsReducer,
  pitchDeckSlideCoachTranscriptDataPointJunctions:
    pitchDeckSlideCoachTranscriptDataPointJunctionsReducer,
  pitchDeckSlideStudio: pitchDeckSlideStudioReducer,
  pitchDeckBuilder: pitchDeckBuilderReducer,
  currentPitchDeck: currentPitchDeckReducer,
  transcriptDataPoints: transcriptDataPointsReducer,
  youtubeTranscripts: youtubeTranscriptsReducer,
});
