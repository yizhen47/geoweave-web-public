# Algorithm and dependency notices

ONNX Runtime Web, geotiff.js, ml-matrix, proj4, fflate and their bundled dependencies retain their notices in the generated `inference/*.LEGAL.txt` and `licenses/THIRD_PARTY_LICENSES.txt`. DINOv3 checkpoint redistribution is governed by the upstream model license (see ../local-models/LICENSE.md).

The nearest-feature transform and graph segmentation implement the published SciPy/scikit-image numerical conventions in JavaScript. Independent development fixtures were generated using those packages; neither Python package is a browser dependency. SciPy attribution is included in `browser/THIRD_PARTY_LICENSES.txt`.

Graph segmentation follows scikit-image's Felzenszwalb implementation conventions. Scikit-image is copyright the scikit-image team and distributed under the BSD 3-clause license, reproduced below.

Copyright (C) 2019, the scikit-image team. All rights reserved.

Redistribution and use in source and binary forms, with or without modification, are permitted provided that the following conditions are met:

1. Redistributions of source code must retain the above copyright notice, this list of conditions and the following disclaimer.
2. Redistributions in binary form must reproduce the above copyright notice, this list of conditions and the following disclaimer in the documentation and/or other materials provided with the distribution.
3. Neither the name of scikit-image nor the names of its contributors may be used to endorse or promote products derived from this software without specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDERS OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
