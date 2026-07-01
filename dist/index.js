import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import * as React from 'react';
import CrazyGLWrapper, { loadGoogleFont, useHeroAnimationFrame, useHeroReady } from '@crazygl/core';
import metadata from './metadata.json';
import './style.css';
const W = { '100': '100', '200': '200', '300': '300', '400': '400', '500': '500', '600': '600', '700': '700', '800': '800', '900': '900' };
function TextIlluminateHero(props) {
    const { rootRef, reducedMotion, pointer, size, heading = 'light it up', radius = 260, shadowColor = '#1d2330', lightColor = '#ffffff', lightSource = 'pointer', orbitSpeed = 0.9, fontSize = 150, headingFontFamily = 'Inter', headingFontWeight = '800', transparentBackground = false, bgColor = '#0a0c14', } = props;
    const weight = W[String(headingFontWeight)] ?? '800';
    const dims = size ?? { width: 1200, height: 720 };
    useHeroReady(props);
    React.useEffect(() => { if (!headingFontFamily || headingFontFamily === 'Inherit')
        return; try {
        loadGoogleFont(headingFontFamily, { weights: ['400', '500', '600', '700', '800', '900'] });
    }
    catch { /* */ } }, [headingFontFamily]);
    const lightRef = React.useRef(null);
    const tRef = React.useRef(0);
    useHeroAnimationFrame(rootRef, ({ delta }) => {
        tRef.current += delta;
        let px, py;
        if (reducedMotion) {
            px = 0.5;
            py = 0.5;
        }
        else if (lightSource === 'auto-orbit') {
            const k = Math.max(0.05, Number(orbitSpeed) || 0.9);
            px = 0.5 + Math.cos(tRef.current * k) * 0.35;
            py = 0.5 + Math.sin(tRef.current * k * 1.22) * 0.18;
        }
        else {
            px = pointer.x;
            py = pointer.y;
        }
        const w = dims.width || 1200, h = dims.height || 720;
        if (lightRef.current) {
            // Mask coords are in stage pixels — the light layer fills the
            // whole crazygl-content (not just the text bbox), so the radial
            // gradient can extend past the letterforms without clipping.
            lightRef.current.style.setProperty('--cgl-tlx', `${px * w}px`);
            lightRef.current.style.setProperty('--cgl-tly', `${py * h}px`);
        }
    });
    const ff = headingFontFamily && headingFontFamily !== 'Inherit' ? `"${headingFontFamily}", system-ui` : 'system-ui';
    const headingStyle = { fontFamily: ff, fontWeight: weight, fontSize: `${Math.max(28, fontSize)}px` };
    return (_jsxs(_Fragment, { children: [_jsx("crazygl-stage", { style: { background: transparentBackground ? 'transparent' : bgColor } }), _jsxs("crazygl-content", { children: [_jsx("div", { className: "crazygl-til-layer crazygl-til-shadow-layer", children: _jsx("div", { className: "crazygl-til-h", style: { ...headingStyle, color: shadowColor }, children: heading }) }), _jsx("div", { ref: lightRef, className: "crazygl-til-layer crazygl-til-light-layer", style: { ['--cgl-til-r']: `${radius}px` }, children: _jsx("div", { className: "crazygl-til-h", style: { ...headingStyle, color: lightColor }, children: heading }) })] })] }));
}
export default function TextIlluminate(props) { return _jsx(CrazyGLWrapper, { hero: TextIlluminateHero, metadata: metadata, ...props }); }
export { metadata };
