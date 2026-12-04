import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {ProjectVideo, projectFrames} from './engine/project.jsx';
import {CATALOG, toClip} from './catalog/catalog.js';
const sample = {clips: [toClip(CATALOG[0]), toClip(CATALOG[10]), toClip(CATALOG[99])], theme: null};
registerRoot(() => <>
  <Composition id="Project" component={ProjectVideo} fps={30} width={1920} height={1080} durationInFrames={projectFrames(sample)} defaultProps={sample}
    calculateMetadata={({props}) => ({durationInFrames: projectFrames(props)})} />
</>);
