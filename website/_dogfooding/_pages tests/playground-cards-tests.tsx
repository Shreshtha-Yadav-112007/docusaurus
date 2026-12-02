/**
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import type {ReactNode} from 'react';
import Translate from '@docusaurus/Translate';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import {PlaygroundCardsRow} from '@site/src/components/Playground';

export default function PlaygroundCardsTests(): ReactNode {
  return (
    <Layout title="Playground Cards Tests">
      <div className="container margin-vert--lg">
        <Heading as="h1">
          <Translate id="dogfooding.playgroundCards.title">
            Playground Cards Tests
          </Translate>
        </Heading>
        <PlaygroundCardsRow />
      </div>
    </Layout>
  );
}
