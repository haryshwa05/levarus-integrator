import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';
import Drawflow from 'drawflow';

@Component({
  selector: 'app-node-relation-definition',
  templateUrl: './node-relation-definition.component.html',
  styleUrls: ['./node-relation-definition.component.scss'],
})
export class NodeRelationDefinitionComponent implements AfterViewInit {
  @ViewChild('drawflow', { static: true }) drawflow!: ElementRef;
  editor!: Drawflow;
  private nodeIdCounter = 0;

  ngAfterViewInit(): void {
    const el = this.drawflow.nativeElement;
    this.editor = new Drawflow(el);
    this.editor.start();
  }

  onNodeTypeSelect(event: any): void {
    const nodeType = event.target.value;
    if (nodeType) {
      this.addNode(nodeType);
      // Reset dropdown to default option
      event.target.value = '';
    }
  }

  addNode(nodeType: string): void {
    this.nodeIdCounter++;
    const nodeName = nodeType;
    const html = `<div class="node-content">
                    <div class="node-title">${nodeName}</div>
                    <div class="node-id">#${this.nodeIdCounter}</div>
                  </div>`;
    const data = { type: nodeType, id: this.nodeIdCounter };
    
    // Calculate position to avoid overlapping
    const pos_x = 100 + (this.nodeIdCounter % 4) * 200;
    const pos_y = 100 + Math.floor(this.nodeIdCounter / 4) * 120;

    this.editor.addNode(
      `${nodeType}_${this.nodeIdCounter}`, 
      1, 
      1, 
      pos_x, 
      pos_y, 
      `node-${nodeType.toLowerCase().replace(/\s+/g, '-')}`, 
      data, 
      html, 
      false
    );
  }

  clearAll(): void {
    this.editor.clear();
    this.nodeIdCounter = 0;
  }
}
