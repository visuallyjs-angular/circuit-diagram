import {CONNECTOR_TYPE_ORTHOGONAL} from "@visuallyjs/browser-ui"
import type {Node, Group} from "@visuallyjs/browser-ui";
import type {AngularSurfaceOptions} from "@visuallyjs/browser-ui-angular";
import { ELECTRONICS_COMPONENTS } from "./electronics-components";

const options:AngularSurfaceOptions = {
    zoomToFit:true,
    grid:{ size:{width:10, height:10} },

    edges: {
        layerIndex:0,
        detachable:false,
        connector: {
            type:CONNECTOR_TYPE_ORTHOGONAL,
            options:{
                cornerRadius:5,
                stub:0,
                alwaysRespectStubs:true
            }
        },
        allowUnattached:false
    },
    profile: {
        type: "diagram",
        lineCrossings:true,
        lasso:{
            autoArm:true
        },
        mediator:{
            canResize:() => false,
            canRotate:(v:Node|Group) => v.group == null && v.type !== "junction",
            canClone:(v:Node|Group) => v.group == null,
            canDelete:(v:Node|Group) => v.group == null,
            canLink:() => false
        },
        edges: {
            deleteButton:"hover",
            deleteButtonLocation:0.5
        },
        cells: {
            rotatable:true,
            rotationStops:4
        }
    }
, vertices: { shapes: {
        sets: [ ELECTRONICS_COMPONENTS()],
        showLabels: true,
        labelPosition: "top"
    } }}

export default options;
